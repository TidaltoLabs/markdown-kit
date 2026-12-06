import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { getRepoDir, isRepoInitialized, parseRepoFilter, printTable } from "./repos.mjs";

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`用法: node scripts/check.mjs [选项]

按依赖拓扑顺序（L0 -> L1 -> L2）批量执行各子仓库校验（支持 Node.js 与 Python 双生态）。

选项:
  --fast                   快速模式：Node 仅跑 typecheck + test，Python 仅跑 mypy + pytest
  --install                若 Node 子仓库缺少 node_modules，自动先执行 pnpm install --frozen-lockfile
  --continue-on-error      某个子仓库失败后继续验证其余子仓库，并在末尾汇总结果
  --repo <name[,name]>     仅验证指定子仓库（支持多次传入或逗号分隔）
  --runtime <node|python>  仅验证指定运行时生态的子仓库
  -h, --help               显示帮助信息`);
  process.exit(0);
}

const fastMode = args.includes("--fast");
const autoInstall = args.includes("--install");
const continueOnError = args.includes("--continue-on-error");
const repos = parseRepoFilter(args);

/**
 * 解析本机可用的 uv 命令路径。
 *
 * @returns {string} uv 可执行命令名或绝对路径
 */
function resolveUvBin() {
  const probe = spawnSync("uv", ["--version"], { stdio: "ignore" });
  if (probe.status === 0) {
    return "uv";
  }
  const localUv = path.join(os.homedir(), ".local", "bin", "uv");
  if (existsSync(localUv)) {
    return localUv;
  }
  return "uv";
}

const uvBin = resolveUvBin();

/**
 * 在子仓库目录执行命令并将输出直接透传到终端。
 *
 * @param {string} cwd - 子仓库目录
 * @param {string} bin - 命令名
 * @param {string[]} cmdArgs - 命令参数
 * @param {string} [label] - 控制台打印前缀名
 * @returns {boolean} 退出码为 0 时返回 true
 */
function runCmd(cwd, bin, cmdArgs, label = bin) {
  console.log(`  $ ${label} ${cmdArgs.join(" ")}`);
  const res = spawnSync(bin, cmdArgs, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32"
  });
  return res.status === 0;
}

const summary = [];

for (const repo of repos) {
  const startedAt = Date.now();
  const cwd = getRepoDir(repo);
  console.log(`\n=== [${repo.layer} · ${repo.runtime}] ${repo.name} ===`);

  if (!isRepoInitialized(repo)) {
    console.error("子仓库未初始化，请先运行 pnpm run sync");
    summary.push({ name: repo.name, layer: repo.layer, runtime: repo.runtime, status: "失败(未检出)", seconds: "0.0s" });
    if (!continueOnError) break;
    continue;
  }

  let ok = true;

  if (repo.runtime === "python") {
    if (fastMode) {
      ok =
        runCmd(cwd, uvBin, ["run", "--extra", "dev", "mypy", "src", "tests"], "uv") &&
        runCmd(cwd, uvBin, ["run", "--extra", "dev", "pytest", "-q"], "uv");
    } else {
      ok =
        runCmd(cwd, uvBin, ["run", "--extra", "dev", "ruff", "check", "."], "uv") &&
        runCmd(cwd, uvBin, ["run", "--extra", "dev", "mypy", "src", "tests"], "uv") &&
        runCmd(cwd, uvBin, ["run", "--extra", "dev", "pytest", "-q"], "uv");
    }
  } else {
    if (!existsSync(path.join(cwd, "node_modules"))) {
      if (autoInstall) {
        const installed = runCmd(cwd, "pnpm", ["install", "--frozen-lockfile"]);
        if (!installed) {
          const seconds = `${((Date.now() - startedAt) / 1000).toFixed(1)}s`;
          summary.push({ name: repo.name, layer: repo.layer, runtime: repo.runtime, status: "失败(依赖安装)", seconds });
          if (!continueOnError) break;
          continue;
        }
      } else {
        console.error(`缺少 node_modules，请先在 ${repo.path} 安装依赖或附加 --install 参数`);
        summary.push({ name: repo.name, layer: repo.layer, runtime: repo.runtime, status: "失败(未装依赖)", seconds: "0.0s" });
        if (!continueOnError) break;
        continue;
      }
    }

    if (fastMode) {
      ok = runCmd(cwd, "pnpm", ["run", "typecheck"]) && runCmd(cwd, "pnpm", ["test"]);
    } else {
      ok = runCmd(cwd, "pnpm", ["run", repo.verifyScript]);
    }
  }

  const seconds = `${((Date.now() - startedAt) / 1000).toFixed(1)}s`;
  summary.push({
    name: repo.name,
    layer: repo.layer,
    runtime: repo.runtime,
    status: ok ? "通过" : "失败",
    seconds
  });

  if (!ok && !continueOnError) {
    break;
  }
}

console.log("\n校验汇总：");
printTable(
  ["仓库", "层级", "运行时", "结果", "耗时"],
  summary.map((s) => [s.name, s.layer, s.runtime, s.status, s.seconds])
);

const hasFailure = summary.some((s) => s.status !== "通过") || summary.length !== repos.length;
process.exit(hasFailure ? 1 : 0);
