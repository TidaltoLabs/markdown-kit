import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { getRepoDir, isRepoInitialized, REPOS } from "./repos.mjs";

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`用法: node scripts/bump-version.mjs --version <X.Y.Z> [选项]

按拓扑锁步规则批量更新子仓库 package.json / pyproject.toml 版本号，并可选对齐跨仓生态依赖下界。

选项:
  --version <X.Y.Z>        目标语义化版本号（必填，例如 0.6.0 或 1.0.0-beta.1）
  --layer <L0|L1|L2|all>   仅操作指定层级（可多次传入或逗号分隔，默认 all）
  --repo <name[,name]>     仅操作指定子仓库（支持多次传入或逗号分隔）
  --exclude <name[,name]>  排除指定子仓库
  --sync-deps              同步更新选中仓库中指向其他 markdown-kit 同仓/上游公开包的依赖声明
  --dry-run                仅预览即将变更的文件与内容，不写入磁盘
  -h, --help               显示帮助信息`);
  process.exit(0);
}

const LAYER_RANK = { L0: 0, L1: 1, L2: 2 };

/**
 * 解析多值命令行选项（支持 `--flag val1,val2` 与 `--flag=val1`）。
 *
 * @param {string[]} argv - 命令行参数
 * @param {string} flag - 选项名（含 `--`）
 * @returns {string[]} 拆分去空后的参数列表
 */
function parseMultiFlag(argv, flag) {
  const out = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === flag && argv[i + 1]) {
      out.push(...argv[i + 1].split(",").map((s) => s.trim()).filter(Boolean));
      i += 1;
    } else if (arg.startsWith(`${flag}=`)) {
      out.push(...arg.slice(flag.length + 1).split(",").map((s) => s.trim()).filter(Boolean));
    }
  }
  return out;
}

/**
 * 读取单值命令行选项。
 */
function parseSingleFlag(argv, flag) {
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === flag && argv[i + 1]) return argv[i + 1].trim();
    if (arg.startsWith(`${flag}=`)) return arg.slice(flag.length + 1).trim();
  }
  return "";
}

/**
 * 校验并拆分 SemVer，同时推导 Python PEP 440 对应版本。
 *
 * @param {string} raw - 目标版本号
 * @returns {{ npmVersion: string, pyVersion: string }} 双端规范版本号
 */
function parseTargetVersion(raw) {
  const match = /^(\d+\.\d+\.\d+)(?:-(alpha|beta|rc)\.(\d+))?$/i.exec(raw);
  if (!match) {
    throw new Error(
      `无效目标版本号: "${raw}"。仅支持 X.Y.Z 或 X.Y.Z-(alpha|beta|rc).N 格式（如 0.6.0、1.0.0-beta.1）`
    );
  }
  const base = match[1];
  if (!match[2]) {
    return { npmVersion: base, pyVersion: base };
  }
  const tag = match[2].toLowerCase();
  const num = match[3];
  const pepMap = { alpha: "a", beta: "b", rc: "rc" };
  return {
    npmVersion: `${base}-${tag}.${num}`,
    pyVersion: `${base}${pepMap[tag]}${num}`
  };
}

/**
 * 收集 Node 子仓库内全部 package.json（含根目录与 packages/*）。
 */
function collectPackageFiles(repoDir) {
  const files = [];
  const rootPkg = path.join(repoDir, "package.json");
  if (existsSync(rootPkg)) files.push(rootPkg);
  const packagesDir = path.join(repoDir, "packages");
  if (existsSync(packagesDir)) {
    for (const entry of readdirSync(packagesDir, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name)
    )) {
      if (!entry.isDirectory()) continue;
      const pkgFile = path.join(packagesDir, entry.name, "package.json");
      if (existsSync(pkgFile)) files.push(pkgFile);
    }
  }
  return files;
}

/**
 * 递归查找 Python `src/` 目录下包含 `__version__` 定义的文件。
 */
function findPythonVersionFiles(dir) {
  const found = [];
  if (!existsSync(dir)) return found;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...findPythonVersionFiles(full));
    } else if (entry.isFile() && entry.name.endsWith(".py")) {
      const content = readFileSync(full, "utf8");
      if (/^__version__\s*=\s*["'][^"']+["']/m.test(content)) {
        found.push(full);
      }
    }
  }
  return found;
}

/**
 * 根据既有依赖范围前缀格式化新版本声明。
 */
function formatUpdatedSpec(oldSpec, targetNpmVersion) {
  const trimmed = String(oldSpec).trim();
  if (trimmed.startsWith("^")) return `^${targetNpmVersion}`;
  if (trimmed.startsWith("~")) return `~${targetNpmVersion}`;
  if (trimmed.startsWith(">=")) return `>=${targetNpmVersion}`;
  return targetNpmVersion;
}

const rawVersion = parseSingleFlag(args, "--version");
if (!rawVersion) {
  console.error("错误: 必须提供 --version <X.Y.Z> 参数。请运行 --help 查看用法。");
  process.exit(1);
}

const { npmVersion, pyVersion } = parseTargetVersion(rawVersion);
const dryRun = args.includes("--dry-run");
const syncDeps = args.includes("--sync-deps");
const requestedRepos = new Set(parseMultiFlag(args, "--repo"));
const excludedRepos = new Set(parseMultiFlag(args, "--exclude"));
const rawLayers = parseMultiFlag(args, "--layer").map((l) => l.toUpperCase());
const activeLayers =
  rawLayers.length === 0 || rawLayers.includes("ALL") ? null : new Set(rawLayers);

if (activeLayers) {
  for (const l of activeLayers) {
    if (!(l in LAYER_RANK)) {
      console.error(`错误: 未知层级 "${l}"。可选值: L0, L1, L2, all`);
      process.exit(1);
    }
  }
}

for (const name of [...requestedRepos, ...excludedRepos]) {
  if (!REPOS.some((r) => r.name === name)) {
    console.error(`错误: 未知子仓库 "${name}"。可选值: ${REPOS.map((r) => r.name).join(", ")}`);
    process.exit(1);
  }
}

// 预先建立所有公开 npm 包所属层级的索引，供 --sync-deps 过滤反向依赖例外
const npmPkgLayerMap = new Map();
for (const repo of REPOS) {
  if (!isRepoInitialized(repo) || repo.runtime !== "node") continue;
  for (const pkgFile of collectPackageFiles(getRepoDir(repo))) {
    const pkg = JSON.parse(readFileSync(pkgFile, "utf8"));
    if (pkg.private !== true && pkg.name) {
      npmPkgLayerMap.set(pkg.name, repo.layer);
    }
  }
}

const targetRepos = REPOS.filter((repo) => {
  if (requestedRepos.size > 0 && !requestedRepos.has(repo.name)) return false;
  if (excludedRepos.has(repo.name)) return false;
  if (activeLayers && !activeLayers.has(repo.layer)) return false;
  return true;
});

const changes = [];

for (const repo of targetRepos) {
  if (!isRepoInitialized(repo)) {
    console.error(`警告: 子仓库 ${repo.name} 尚未初始化，已跳过`);
    continue;
  }
  const repoDir = getRepoDir(repo);

  if (repo.runtime === "python") {
    const pyToml = path.join(repoDir, "pyproject.toml");
    const content = readFileSync(pyToml, "utf8");
    const updated = content.replace(
      /(\[project\][\s\S]*?^version\s*=\s*["'])([^"']+)(["'])/m,
      `$1${pyVersion}$3`
    );
    if (updated !== content) {
      changes.push({ repo: repo.name, file: pyToml, detail: `version -> ${pyVersion}` });
      if (!dryRun) writeFileSync(pyToml, updated, "utf8");
    }

    for (const pyFile of findPythonVersionFiles(path.join(repoDir, "src"))) {
      const pySrc = readFileSync(pyFile, "utf8");
      const nextPySrc = pySrc.replace(
        /(^__version__\s*=\s*["'])([^"']+)(["'])/m,
        `$1${pyVersion}$3`
      );
      if (nextPySrc !== pySrc) {
        changes.push({ repo: repo.name, file: pyFile, detail: `__version__ -> ${pyVersion}` });
        if (!dryRun) writeFileSync(pyFile, nextPySrc, "utf8");
      }
    }
    continue;
  }

  for (const pkgFile of collectPackageFiles(repoDir)) {
    const raw = readFileSync(pkgFile, "utf8");
    const pkg = JSON.parse(raw);
    const notes = [];

    if (pkg.private !== true && pkg.version && pkg.version !== npmVersion) {
      notes.push(`version: ${pkg.version} -> ${npmVersion}`);
      pkg.version = npmVersion;
    }

    if (syncDeps) {
      for (const field of ["dependencies", "peerDependencies", "devDependencies"]) {
        const depsObj = pkg[field];
        if (!depsObj || typeof depsObj !== "object") continue;
        for (const [depName, spec] of Object.entries(depsObj)) {
          if (!npmPkgLayerMap.has(depName)) continue;
          if (String(spec).startsWith("workspace:")) continue;
          const targetLayer = npmPkgLayerMap.get(depName);
          // 跳过低层对高层可选 peer/devDependencies 的反向引用，避免跨波次死锁
          if (
            (field === "peerDependencies" || field === "devDependencies") &&
            targetLayer !== undefined &&
            LAYER_RANK[repo.layer] < LAYER_RANK[targetLayer]
          ) {
            continue;
          }
          const nextSpec = formatUpdatedSpec(spec, npmVersion);
          if (nextSpec !== spec) {
            notes.push(`${field}.${depName}: ${spec} -> ${nextSpec}`);
            depsObj[depName] = nextSpec;
          }
        }
      }
    }

    if (notes.length > 0) {
      changes.push({ repo: repo.name, file: pkgFile, detail: notes.join("; ") });
      if (!dryRun) {
        const trailingNewline = raw.endsWith("\n") ? "\n" : "";
        writeFileSync(pkgFile, `${JSON.stringify(pkg, null, 2)}${trailingNewline}`, "utf8");
      }
    }
  }

  // 同步更新 markdown-themes/packages/markdown-themes/themes/*/theme.json 的 version 字段
  const embeddedThemesDir = path.join(repoDir, "packages/markdown-themes/themes");
  if (existsSync(embeddedThemesDir)) {
    for (const entry of readdirSync(embeddedThemesDir, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name)
    )) {
      if (!entry.isDirectory()) continue;
      const themeJsonPath = path.join(embeddedThemesDir, entry.name, "theme.json");
      if (!existsSync(themeJsonPath)) continue;
      const rawTheme = readFileSync(themeJsonPath, "utf8");
      const themeMeta = JSON.parse(rawTheme);
      if (themeMeta.version !== npmVersion) {
        changes.push({
          repo: repo.name,
          file: themeJsonPath,
          detail: `theme.json version: ${themeMeta.version ?? "<none>"} -> ${npmVersion}`
        });
        if (!dryRun) {
          themeMeta.version = npmVersion;
          const trailingNewline = rawTheme.endsWith("\n") ? "\n" : "";
          writeFileSync(themeJsonPath, `${JSON.stringify(themeMeta, null, 2)}${trailingNewline}`, "utf8");
        }
      }
    }
  }
}

console.log(
  `${dryRun ? "[预览模式] " : ""}目标版本: npm=${npmVersion}, python=${pyVersion}，命中子仓库 ${targetRepos.length} 个，变更文件 ${changes.length} 处：\n`
);
for (const c of changes) {
  console.log(`- [${c.repo}] ${path.relative(process.cwd(), c.file)}: ${c.detail}`);
}
