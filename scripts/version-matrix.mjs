import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { getRepoDir, isRepoInitialized, parseRepoFilter, printTable, REPOS } from "./repos.mjs";

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`用法: node scripts/version-matrix.mjs [选项]

扫描子仓库全部 package.json 与 pyproject.toml，汇总公开 npm / PyPI 包版本并检查跨仓依赖与锁步一致性。

选项:
  --strict                 若检测到任何跨仓依赖版本滞后/漂移（或开启 --lockstep 时版本不统一），返回非零退出码
  --lockstep               校保全生态公开包（npm + PyPI 归一化后）是否对齐同一版本号
  --json                   以 JSON 格式输出包清单、锁步汇总与跨仓依赖分析
  --repo <name[,name]>     仅扫描指定子仓库（支持多次传入或逗号分隔）
  --runtime <node|python>  仅扫描指定运行时生态的子仓库
  -h, --help               显示帮助信息`);
  process.exit(0);
}

const strictMode = args.includes("--strict");
const lockstepMode = args.includes("--lockstep");
const jsonMode = args.includes("--json");
const repos = parseRepoFilter(args);

const LAYER_RANK = { L0: 0, L1: 1, L2: 2 };

/**
 * 解析三段式语义化版本号及可选预发布段（如 `1.0.0-beta.6` / `1.0.0b6` / `1.0.0rc1`）。
 *
 * @param {string} ver - 原始版本号字符串（支持 ^ / ~ / >= / == 前缀）
 * @returns {{ major: number, minor: number, patch: number, preType: number, preNum: number, normalized: string } | null} 解析结果
 */
function parseSemver(ver) {
  const clean = String(ver).trim().replace(/^[\^~>=<\s]+/, "");
  const match = /^(\d+)\.(\d+)\.(\d+)(?:(?:-?(alpha|a|beta|b|rc))\.?(\d+))?/i.exec(clean);
  if (!match) return null;
  const tagRaw = (match[4] || "").toLowerCase();
  const preTypeMap = { alpha: 1, a: 1, beta: 2, b: 2, rc: 3 };
  const preNameMap = { alpha: "alpha", a: "alpha", beta: "beta", b: "beta", rc: "rc" };
  const preType = tagRaw ? (preTypeMap[tagRaw] ?? 0) : 4;
  const preNum = match[5] ? Number(match[5]) : 0;
  const base = `${match[1]}.${match[2]}.${match[3]}`;
  const normalized = tagRaw ? `${base}-${preNameMap[tagRaw] ?? tagRaw}.${preNum}` : base;
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    preType,
    preNum,
    normalized
  };
}

/**
 * 比较两个解析后版本号的大小：a < b 返回 -1，相等返回 0，a > b 返回 1。
 */
function compareParsedSemver(a, b) {
  for (const k of ["major", "minor", "patch", "preType", "preNum"]) {
    if (a[k] !== b[k]) return a[k] < b[k] ? -1 : 1;
  }
  return 0;
}

/**
 * 比较声明的 npm 依赖范围是否已落后于生态当前版本。
 *
 * @param {string} spec - package.json 中声明的版本范围
 * @param {string | null} latest - 生态总仓内对应包的当前版本
 * @returns {"对齐"|"兼容但非最新"|"版本滞后"|"未在总仓找到"|"需人工核对"} 检查结论
 */
function evaluateSpec(spec, latest) {
  if (!latest) return "未在总仓找到";
  if (spec === latest) return "对齐";

  const reqVer = parseSemver(spec);
  const curVer = parseSemver(latest);
  if (!reqVer || !curVer) return "需人工核对";

  const cmp = compareParsedSemver(curVer, reqVer);
  if (!spec.startsWith("^") && !spec.startsWith("~")) {
    return cmp === 0 ? "对齐" : "版本滞后";
  }

  if (spec.startsWith("^")) {
    const sameMajor = reqVer.major === curVer.major && (reqVer.major > 0 || reqVer.minor === curVer.minor);
    if (!sameMajor || cmp < 0) return "版本滞后";
    return cmp === 0 ? "对齐" : "兼容但非最新";
  }

  if (reqVer.major !== curVer.major || reqVer.minor !== curVer.minor || cmp < 0) {
    return "版本滞后";
  }
  return cmp === 0 ? "对齐" : "兼容但非最新";
}

/**
 * 比较 Python PEP 440 依赖说明是否对齐总仓当前版本。
 *
 * @param {string} spec - pyproject.toml 中的版本范围
 * @param {string | null} latest - 生态当前版本
 * @returns {"对齐"|"兼容但非最新"|"版本滞后"|"未在总仓找到"|"需人工核对"} 检查结论
 */
function evaluatePySpec(spec, latest) {
  if (!latest) return "未在总仓找到";
  const cleanSpec = String(spec).trim();
  if (cleanSpec === "*" || cleanSpec === latest) return "对齐";
  const curVer = parseSemver(latest);
  if (!curVer) return "需人工核对";

  const clauses = cleanSpec.split(",").map((s) => s.trim()).filter(Boolean);
  if (clauses.length === 0) return "需人工核对";

  let exactMatch = false;
  let lowerExact = false;

  for (const clause of clauses) {
    const opMatch = /^(>=|<=|==|!=|~=|>|<)\s*(.+)$/.exec(clause);
    const op = opMatch ? opMatch[1] : "==";
    const rawVer = opMatch ? opMatch[2].trim() : clause;
    const reqVer = parseSemver(rawVer);
    if (!reqVer) return "需人工核对";

    const cmp = compareParsedSemver(curVer, reqVer);
    if (op === "==") {
      if (cmp !== 0) return "版本滞后";
      exactMatch = true;
    } else if (op === "!=") {
      if (cmp === 0) return "版本滞后";
    } else if (op === ">=") {
      if (cmp < 0) return "版本滞后";
      if (cmp === 0) lowerExact = true;
    } else if (op === ">") {
      if (cmp <= 0) return "版本滞后";
    } else if (op === "<=") {
      if (cmp > 0) return "版本滞后";
    } else if (op === "<") {
      if (cmp >= 0) return "版本滞后";
    } else if (op === "~=") {
      const compat = curVer.major === reqVer.major && curVer.minor === reqVer.minor && cmp >= 0;
      if (!compat) return "版本滞后";
      if (cmp === 0) lowerExact = true;
    }
  }

  if (exactMatch || lowerExact) return "对齐";
  return "兼容但非最新";
}

/**
 * 收集 Node 子仓库内全部 package.json 路径（含根目录与 packages/* 子目录）。
 *
 * @param {string} repoDir - 子仓库根目录
 * @returns {string[]} package.json 路径数组
 */
function collectPackageFiles(repoDir) {
  const files = [];
  const rootPkg = path.join(repoDir, "package.json");
  if (existsSync(rootPkg)) {
    files.push(rootPkg);
  }
  const packagesDir = path.join(repoDir, "packages");
  if (existsSync(packagesDir)) {
    for (const entry of readdirSync(packagesDir, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name)
    )) {
      if (!entry.isDirectory()) continue;
      const pkgFile = path.join(packagesDir, entry.name, "package.json");
      if (existsSync(pkgFile)) {
        files.push(pkgFile);
      }
    }
  }
  return files;
}

/**
 * 轻量解析 Python pyproject.toml 中 `[project]` 与 `[project.optional-dependencies]` 段。
 *
 * @param {string} pyprojectPath - pyproject.toml 文件路径
 * @returns {{ name: string, version: string, dependencies: string[], optionalDependencies: Array<{ group: string, deps: string[] }> } | null} 解析结果
 */
function parsePyprojectManifest(pyprojectPath) {
  if (!existsSync(pyprojectPath)) return null;
  const content = readFileSync(pyprojectPath, "utf8");
  const projectMatch = /(?:^|\n)\[project\]\s*\n([\s\S]*?)(?=\n\[|$)/.exec(content);
  if (!projectMatch) return null;
  const block = projectMatch[1];

  const nameMatch = /^name\s*=\s*["']([^"']+)["']/m.exec(block);
  const verMatch = /^version\s*=\s*["']([^"']+)["']/m.exec(block);
  if (!nameMatch || !verMatch) return null;

  const dependencies = [];
  const depsMatch = /^dependencies\s*=\s*\[([\s\S]*?)\]/m.exec(block);
  if (depsMatch) {
    for (const itemMatch of depsMatch[1].matchAll(/["']([^"']+)["']/g)) {
      dependencies.push(itemMatch[1].trim());
    }
  }

  const optionalDependencies = [];
  const optSectionMatch = /(?:^|\n)\[project\.optional-dependencies\]\s*\n([\s\S]*?)(?=\n\[|$)/.exec(content);
  if (optSectionMatch) {
    const optBlock = optSectionMatch[1];
    for (const grpMatch of optBlock.matchAll(/^([a-zA-Z0-9_-]+)\s*=\s*\[([\s\S]*?)\]/gm)) {
      const group = grpMatch[1].trim();
      const deps = [];
      for (const itemMatch of grpMatch[2].matchAll(/["']([^"']+)["']/g)) {
        deps.push(itemMatch[1].trim());
      }
      optionalDependencies.push({ group, deps });
    }
  }

  return {
    name: nameMatch[1].trim(),
    version: verMatch[1].trim(),
    dependencies,
    optionalDependencies
  };
}

const selectedNames = new Set(repos.map((r) => r.name));
const publishedPackages = [];
const publishedPythonPackages = [];
const publishedMap = new Map();
const publishedPyMap = new Map();
const packageLayerMap = new Map();
const manifests = [];
const pyManifests = [];

// 始终遍历全部已初始化子仓建立完整生态版本字典，再按筛选条件展示目标
for (const repo of REPOS) {
  if (!isRepoInitialized(repo)) {
    if (selectedNames.has(repo.name)) {
      console.error(`警告: 子仓库 ${repo.name} 尚未初始化，已跳过扫描`);
    }
    continue;
  }
  const repoDir = getRepoDir(repo);

  if (repo.runtime === "python") {
    const pyPkg = parsePyprojectManifest(path.join(repoDir, "pyproject.toml"));
    if (pyPkg) {
      publishedPyMap.set(pyPkg.name, pyPkg.version);
      packageLayerMap.set(pyPkg.name, repo.layer);
      if (selectedNames.has(repo.name)) {
        publishedPythonPackages.push({
          repo: repo.name,
          layer: repo.layer,
          name: pyPkg.name,
          version: pyPkg.version
        });
        pyManifests.push({ repo: repo.name, layer: repo.layer, pyPkg });
      }
    }
    continue;
  }

  for (const pkgFile of collectPackageFiles(repoDir)) {
    const pkg = JSON.parse(readFileSync(pkgFile, "utf8"));
    if (pkg.private !== true && pkg.name && pkg.version) {
      publishedMap.set(pkg.name, pkg.version);
      packageLayerMap.set(pkg.name, repo.layer);
      if (selectedNames.has(repo.name)) {
        publishedPackages.push({
          repo: repo.name,
          layer: repo.layer,
          name: pkg.name,
          version: pkg.version
        });
      }
    }
    if (selectedNames.has(repo.name)) {
      manifests.push({ repo: repo.name, layer: repo.layer, pkg });
    }
  }
}

const crossRepoDeps = [];
for (const { repo, layer, pkg } of manifests) {
  for (const field of ["dependencies", "peerDependencies", "devDependencies"]) {
    for (const [depName, spec] of Object.entries(pkg[field] ?? {})) {
      if (!depName.startsWith("@tidaltolabs/")) continue;
      // 忽略同一工作区内部引用
      if (String(spec).startsWith("workspace:")) continue;
      const latest = publishedMap.get(depName) ?? null;
      const targetLayer = packageLayerMap.get(depName);
      // 显式放行低层仓库（如 L0 markdown-font-pack）对高层仓库（L2 markdown-docx）的反向 peer/dev 兼容引用
      const isReverseCompatException =
        (field === "peerDependencies" || field === "devDependencies") &&
        targetLayer !== undefined &&
        LAYER_RANK[layer] < LAYER_RANK[targetLayer];
      const status = isReverseCompatException ? "反向兼容例外" : evaluateSpec(String(spec), latest);
      crossRepoDeps.push({
        consumerRepo: repo,
        consumerPkg: pkg.name,
        field,
        targetPkg: depName,
        declaredSpec: String(spec),
        ecosystemVersion: latest ?? "-",
        status
      });
    }
  }
}

for (const { repo, pyPkg } of pyManifests) {
  const groups = [
    { field: "dependencies", deps: pyPkg.dependencies },
    ...pyPkg.optionalDependencies.map((opt) => ({
      field: `optional-dependencies.${opt.group}`,
      deps: opt.deps
    }))
  ];
  for (const { field, deps } of groups) {
    for (const depSpec of deps) {
      const m = /^(tidaltolabs-[a-z0-9-]+)\s*(.*)$/i.exec(depSpec);
      if (!m) continue;
      const depName = m[1];
      const spec = m[2].trim() || "*";
      const latest = publishedPyMap.get(depName) ?? null;
      crossRepoDeps.push({
        consumerRepo: repo,
        consumerPkg: pyPkg.name,
        field,
        targetPkg: depName,
        declaredSpec: spec,
        ecosystemVersion: latest ?? "-",
        status: evaluatePySpec(spec, latest)
      });
    }
  }
}

// 统计锁步版本分布（将 Python PEP 440 版本归一化为标准 SemVer 键）
const lockstepGroups = new Map();
for (const pkg of [...publishedPackages, ...publishedPythonPackages]) {
  const parsed = parseSemver(pkg.version);
  const key = parsed ? parsed.normalized : pkg.version;
  if (!lockstepGroups.has(key)) {
    lockstepGroups.set(key, []);
  }
  lockstepGroups.get(key).push(`${pkg.repo}:${pkg.name}@${pkg.version}`);
}

const totalPublishedCount = publishedPackages.length + publishedPythonPackages.length;
const lockstepVersions = Array.from(lockstepGroups.keys());
const hasLockstepDrift = totalPublishedCount > 0 && lockstepVersions.length !== 1;
const hasDrift = crossRepoDeps.some((d) => d.status !== "对齐" && d.status !== "反向兼容例外");

if (jsonMode) {
  console.log(
    JSON.stringify(
      {
        publishedPackages,
        publishedPythonPackages,
        crossRepoDeps,
        hasDrift,
        lockstep: {
          enabled: lockstepMode,
          totalPackages: totalPublishedCount,
          unified: !hasLockstepDrift,
          versions: Object.fromEntries(lockstepGroups),
          hasLockstepDrift
        }
      },
      null,
      2
    )
  );
} else {
  console.log(`共发现 ${publishedPackages.length} 个公开 npm 包：\n`);
  printTable(
    ["所属仓库", "层级", "npm 包名", "当前版本"],
    publishedPackages.map((p) => [p.repo, p.layer, p.name, p.version])
  );

  console.log(`\n共发现 ${publishedPythonPackages.length} 个公开 PyPI 包：\n`);
  printTable(
    ["所属仓库", "层级", "PyPI 包名", "当前版本"],
    publishedPythonPackages.map((p) => [p.repo, p.layer, p.name, p.version])
  );

  console.log("\n跨仓 @tidaltolabs/* 与 tidaltolabs-* 依赖检查：\n");
  if (crossRepoDeps.length === 0) {
    console.log("无外部跨仓生态依赖引用。");
  } else {
    printTable(
      ["消费仓库", "消费包", "依赖类型", "目标包", "声明版本", "生态当前版本", "状态"],
      crossRepoDeps.map((d) => [
        d.consumerRepo,
        d.consumerPkg,
        d.field,
        d.targetPkg,
        d.declaredSpec,
        d.ecosystemVersion,
        d.status
      ])
    );
  }

  if (lockstepMode || hasLockstepDrift) {
    console.log("\n全生态锁步版本检查：\n");
    if (!hasLockstepDrift && totalPublishedCount > 0) {
      console.log(`锁步版本校验：通过（全部 ${totalPublishedCount} 个公开包统一为 ${lockstepVersions[0]}）`);
    } else {
      console.log(`锁步版本校验：存在 ${lockstepVersions.length} 个不同版本（共 ${totalPublishedCount} 个公开包）：`);
      for (const [ver, items] of lockstepGroups.entries()) {
        console.log(`  - ${ver}（${items.length} 个）：${items.join(", ")}`);
      }
    }
  }
}

if (strictMode && (hasDrift || (lockstepMode && hasLockstepDrift))) {
  process.exit(1);
}
if (lockstepMode && hasLockstepDrift) {
  process.exit(1);
}
