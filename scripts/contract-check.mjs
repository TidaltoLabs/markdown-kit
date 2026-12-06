import { existsSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { printTable, ROOT_DIR } from "./repos.mjs";

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`用法: node scripts/contract-check.mjs [选项]

对前端 (@tidaltolabs/markdown-echarts) 与 Python (tidaltolabs-markdown-echarts) 执行 ECharts v1 跨语言黄金契约校验。

选项:
  --build       若前端子仓缺少 node_modules 或 dist/，自动执行 pnpm install --frozen-lockfile 与 pnpm run build
  --cases PATH  指定自定义契约用例 JSON 文件（默认 fixtures/echarts-v1/cases.json）
  -h, --help    显示帮助信息`);
  process.exit(0);
}

const autoBuild = args.includes("--build");
let casesPath = path.join(ROOT_DIR, "fixtures/echarts-v1/cases.json");
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === "--cases" && args[i + 1]) {
    casesPath = path.resolve(ROOT_DIR, args[i + 1]);
    i += 1;
  } else if (args[i].startsWith("--cases=")) {
    casesPath = path.resolve(ROOT_DIR, args[i].slice("--cases=".length));
  }
}

/**
 * 解析本机可用的 uv 命令路径。
 *
 * @returns {string} uv 可执行命令名或绝对路径
 */
function resolveUvBin() {
  const probe = spawnSync("uv", ["--version"], { stdio: "ignore" });
  if (probe.status === 0) return "uv";
  const localUv = path.join(os.homedir(), ".local", "bin", "uv");
  return existsSync(localUv) ? localUv : "uv";
}

const feDir = path.join(ROOT_DIR, "repos/markdown-echarts");
const pyDir = path.join(ROOT_DIR, "repos/markdown-echarts-py");
const feEntry = path.join(feDir, "dist/index.js");

if (!existsSync(feEntry)) {
  if (!autoBuild) {
    console.error("缺少 repos/markdown-echarts/dist/index.js，请附加 --build 参数或在前端子仓先构建。");
    process.exit(1);
  }
  if (!existsSync(path.join(feDir, "node_modules"))) {
    console.log("> pnpm install --frozen-lockfile (repos/markdown-echarts)");
    const inst = spawnSync("pnpm", ["install", "--frozen-lockfile"], { cwd: feDir, stdio: "inherit" });
    if (inst.status !== 0) process.exit(inst.status ?? 1);
  }
  console.log("> pnpm run build (repos/markdown-echarts)");
  const bld = spawnSync("pnpm", ["run", "build"], { cwd: feDir, stdio: "inherit" });
  if (bld.status !== 0) process.exit(bld.status ?? 1);
}

const fixture = JSON.parse(readFileSync(casesPath, "utf8"));
const cases = fixture.cases ?? [];

// 1. 前端 TS 端验证
const { parseEChartsFence } = await import(pathToFileURL(feEntry).href);
const feResults = new Map();
for (const c of cases) {
  try {
    const spec = parseEChartsFence(c.yaml);
    const chartType = String(spec?.option?.series?.[0]?.type ?? "");
    feResults.set(c.id, { ok: true, code: null, chartType });
  } catch (err) {
    feResults.set(c.id, { ok: false, code: err?.code ?? err?.name ?? "ERROR", chartType: null });
  }
}

// 2. Python 端验证
const uvBin = resolveUvBin();
const pyScript = `
import json, sys
from tidaltolabs.markdown_echarts import EChartsFenceError, parse_echarts_fence

fixture = json.loads(sys.stdin.read())
out = {}
for c in fixture["cases"]:
    try:
        spec = parse_echarts_fence(c["yaml"])
        out[c["id"]] = {"ok": True, "code": None, "chartType": spec.get("chart_type")}
    except EChartsFenceError as exc:
        out[c["id"]] = {"ok": False, "code": exc.error_code, "chartType": None}
print(json.dumps(out, ensure_ascii=False))
`;

const pyProc = spawnSync(uvBin, ["run", "python", "-c", pyScript], {
  cwd: pyDir,
  input: JSON.stringify(fixture),
  encoding: "utf8",
  stdio: ["pipe", "pipe", "pipe"]
});
if (pyProc.status !== 0) {
  console.error("Python 契约校验执行失败：\n" + pyProc.stderr);
  process.exit(pyProc.status ?? 1);
}
const pyResults = JSON.parse(pyProc.stdout);

/**
 * 校验单端结果是否符合用例预期。
 *
 * @param {object} testCase - 契约用例定义
 * @param {{ ok: boolean, code: string | null, chartType: string | null }} res - 单端运行结果
 * @returns {boolean} 符合预期返回 true
 */
function matchesExpectation(testCase, res) {
  if (res.ok !== testCase.expectOk) return false;
  if (testCase.expectOk) {
    if (testCase.expectedChartType && res.chartType !== testCase.expectedChartType) return false;
    return true;
  }
  if (Array.isArray(testCase.expectedCodes) && testCase.expectedCodes.length > 0) {
    return testCase.expectedCodes.includes(res.code);
  }
  return true;
}

const rows = [];
let allPassed = true;

for (const c of cases) {
  const fe = feResults.get(c.id);
  const py = pyResults[c.id];
  const fePass = matchesExpectation(c, fe);
  const pyPass = matchesExpectation(c, py);
  const passed = fePass && pyPass;
  if (!passed) allPassed = false;

  const feLabel = fe.ok ? `OK(${fe.chartType})` : `ERR(${fe.code})`;
  const pyLabel = py.ok ? `OK(${py.chartType})` : `ERR(${py.code})`;
  rows.push([c.id, c.expectOk ? "通过" : "拒绝", feLabel, pyLabel, passed ? "一致" : "不一致"]);
}

console.log(`ECharts v1 跨语言黄金契约校验（共 ${cases.length} 条用例）：\n`);
printTable(["用例 ID", "预期", "Node (@tidaltolabs/markdown-echarts)", "Python (tidaltolabs-markdown-echarts)", "结论"], rows);

process.exit(allPassed ? 0 : 1);
