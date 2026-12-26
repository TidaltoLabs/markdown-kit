import { existsSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { printTable, ROOT_DIR } from "./repos.mjs";

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`用法: node scripts/contract-check.mjs [选项]

执行 markdown-kit 跨语言黄金契约校验：
- ECharts v1: @tidaltolabs/markdown-echarts <-> tidaltolabs-markdown-echarts
- Mermaid v1: @tidaltolabs/markdown-mermaid <-> tidaltolabs-markdown-mermaid
- HTML/CJK/Security v1: @tidaltolabs/markdown-html <-> @tidaltolabs/markdown-stream <-> @tidaltolabs/markdown-document

选项:
  --build              若前端子仓缺少 node_modules 或 dist/，自动执行 pnpm install --frozen-lockfile 与 pnpm run build
  --suite <all|echarts|mermaid|html-cjk>  选择要运行的契约套件（默认 all）
  --cases PATH         向后兼容参数，仅运行指定的 echarts-v1 用例文件
  -h, --help           显示帮助信息`);
  process.exit(0);
}

const autoBuild = args.includes("--build");
let suite = "all";
let customEchartsCases = "";
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === "--suite" && args[i + 1]) {
    suite = args[i + 1].trim().toLowerCase();
    i += 1;
  } else if (args[i].startsWith("--suite=")) {
    suite = args[i].slice("--suite=".length).trim().toLowerCase();
  } else if (args[i] === "--cases" && args[i + 1]) {
    customEchartsCases = path.resolve(ROOT_DIR, args[i + 1]);
    suite = "echarts";
    i += 1;
  } else if (args[i].startsWith("--cases=")) {
    customEchartsCases = path.resolve(ROOT_DIR, args[i].slice("--cases=".length));
    suite = "echarts";
  }
}

function resolveUvBin() {
  const probe = spawnSync("uv", ["--version"], { stdio: "ignore" });
  if (probe.status === 0) return "uv";
  const localUv = path.join(os.homedir(), ".local", "bin", "uv");
  return existsSync(localUv) ? localUv : "uv";
}

function ensureBuiltDist(repoRelDir, entryRel) {
  const feDir = path.join(ROOT_DIR, repoRelDir);
  const feEntry = path.join(feDir, entryRel);
  if (!existsSync(feEntry)) {
    if (!autoBuild) {
      console.error(`缺少 ${repoRelDir}/${entryRel}，请附加 --build 参数或在前端子仓先构建。`);
      process.exit(1);
    }
    if (!existsSync(path.join(feDir, "node_modules"))) {
      console.log(`> pnpm install --frozen-lockfile (${repoRelDir})`);
      const inst = spawnSync("pnpm", ["install", "--frozen-lockfile"], { cwd: feDir, stdio: "inherit" });
      if (inst.status !== 0) process.exit(inst.status ?? 1);
    }
    console.log(`> pnpm run build (${repoRelDir})`);
    const bld = spawnSync("pnpm", ["run", "build"], { cwd: feDir, stdio: "inherit" });
    if (bld.status !== 0) process.exit(bld.status ?? 1);
  }
  return feEntry;
}

const uvBin = resolveUvBin();
let globalOk = true;

// ==================== 1. ECharts v1 契约校验 ====================
if (suite === "all" || suite === "echarts") {
  const casesPath = customEchartsCases || path.join(ROOT_DIR, "fixtures/echarts-v1/cases.json");
  const feEntry = ensureBuiltDist("repos/markdown-echarts", "dist/index.js");
  const pyDir = path.join(ROOT_DIR, "repos/markdown-echarts-py");
  const fixture = JSON.parse(readFileSync(casesPath, "utf8"));
  const cases = fixture.cases ?? [];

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
    console.error("ECharts Python 契约校验执行失败：\n" + pyProc.stderr);
    process.exit(pyProc.status ?? 1);
  }
  const pyResults = JSON.parse(pyProc.stdout);

  const matchEcharts = (testCase, res) => {
    if (res.ok !== testCase.expectOk) return false;
    if (testCase.expectOk) {
      return !testCase.expectedChartType || res.chartType === testCase.expectedChartType;
    }
    return !Array.isArray(testCase.expectedCodes) || testCase.expectedCodes.length === 0 || testCase.expectedCodes.includes(res.code);
  };

  const rows = [];
  for (const c of cases) {
    const fe = feResults.get(c.id);
    const py = pyResults[c.id];
    const passed = matchEcharts(c, fe) && matchEcharts(c, py);
    if (!passed) globalOk = false;
    rows.push([
      c.id,
      c.expectOk ? "通过" : "拒绝",
      fe.ok ? `OK(${fe.chartType})` : `ERR(${fe.code})`,
      py.ok ? `OK(${py.chartType})` : `ERR(${py.code})`,
      passed ? "一致" : "不一致"
    ]);
  }
  console.log(`ECharts v1 跨语言黄金契约校验（共 ${cases.length} 条用例）：\n`);
  printTable(["用例 ID", "预期", "Node (@tidaltolabs/markdown-echarts)", "Python (tidaltolabs-markdown-echarts)", "结论"], rows);
  console.log("");
}

// ==================== 2. Mermaid v1 契约校验 ====================
if (suite === "all" || suite === "mermaid") {
  const casesPath = path.join(ROOT_DIR, "fixtures/mermaid-v1/cases.json");
  const feEntry = ensureBuiltDist("repos/markdown-mermaid", "dist/index.js");
  const pyDir = path.join(ROOT_DIR, "repos/markdown-mermaid-py");
  const fixture = JSON.parse(readFileSync(casesPath, "utf8"));
  const cases = fixture.cases ?? [];

  const { normalizeMermaidCode } = await import(pathToFileURL(feEntry).href);
  const feResults = new Map();
  for (const c of cases) {
    try {
      const res = normalizeMermaidCode(c.code, { diagramType: c.diagramType });
      feResults.set(c.id, { ok: true, code: null, diagramType: res.diagramType, normalizedCode: res.code });
    } catch (err) {
      feResults.set(c.id, { ok: false, code: err?.code ?? err?.name ?? "ERROR", diagramType: null, normalizedCode: "" });
    }
  }

  const pyScript = `
import json, sys
from tidaltolabs.markdown_mermaid import MermaidDiagramError, normalize_mermaid_code

fixture = json.loads(sys.stdin.read())
out = {}
for c in fixture["cases"]:
    try:
        dtype, code = normalize_mermaid_code(c["code"], diagram_type=c.get("diagramType"))
        out[c["id"]] = {"ok": True, "code": None, "diagramType": dtype, "normalizedCode": code}
    except MermaidDiagramError as exc:
        out[c["id"]] = {"ok": False, "code": exc.error_code, "diagramType": None, "normalizedCode": ""}
print(json.dumps(out, ensure_ascii=False))
`;
  const pyProc = spawnSync(uvBin, ["run", "python", "-c", pyScript], {
    cwd: pyDir,
    input: JSON.stringify(fixture),
    encoding: "utf8",
    stdio: ["pipe", "pipe", "pipe"]
  });
  if (pyProc.status !== 0) {
    console.error("Mermaid Python 契约校验执行失败：\n" + pyProc.stderr);
    process.exit(pyProc.status ?? 1);
  }
  const pyResults = JSON.parse(pyProc.stdout);

  const matchMermaid = (testCase, res) => {
    if (res.ok !== testCase.expectOk) return false;
    if (testCase.expectOk) {
      if (testCase.expectedDiagramType && res.diagramType !== testCase.expectedDiagramType) return false;
      if (Array.isArray(testCase.expectedContains)) {
        for (const sub of testCase.expectedContains) {
          if (!String(res.normalizedCode || "").includes(sub)) return false;
        }
      }
      return true;
    }
    return !Array.isArray(testCase.expectedCodes) || testCase.expectedCodes.length === 0 || testCase.expectedCodes.includes(res.code);
  };

  const rows = [];
  for (const c of cases) {
    const fe = feResults.get(c.id);
    const py = pyResults[c.id];
    const passed = matchMermaid(c, fe) && matchMermaid(c, py) && (!c.expectOk || fe.normalizedCode === py.normalizedCode);
    if (!passed) globalOk = false;
    rows.push([
      c.id,
      c.expectOk ? "通过" : "拒绝",
      fe.ok ? `OK(${fe.diagramType})` : `ERR(${fe.code})`,
      py.ok ? `OK(${py.diagramType})` : `ERR(${py.code})`,
      passed ? "一致" : "不一致"
    ]);
  }
  console.log(`Mermaid v1 跨语言黄金契约校验（共 ${cases.length} 条用例）：\n`);
  printTable(["用例 ID", "预期", "Node (@tidaltolabs/markdown-mermaid)", "Python (tidaltolabs-markdown-mermaid)", "结论"], rows);
  console.log("");
}

// ==================== 3. HTML / CJK 强调 / 安全脱敏诊断契约校验 ====================
if (suite === "all" || suite === "html-cjk") {
  const casesPath = path.join(ROOT_DIR, "fixtures/html-cjk-security-v1/cases.json");
  const htmlEntry = ensureBuiltDist("repos/markdown-html", "dist/index.js");
  const streamEntry = ensureBuiltDist("repos/markdown-stream", "dist/index.js");
  const docEntry = ensureBuiltDist("repos/markdown-document", "dist/index.js");
  const mdItEntry = path.join(ROOT_DIR, "repos/markdown-html/node_modules/markdown-it/index.mjs");
  const fixture = JSON.parse(readFileSync(casesPath, "utf8"));

  const { default: MarkdownIt } = await import(pathToFileURL(mdItEntry).href);
  const { markdownItHtml, renderMarkdownWithHtml, summarizeHtmlDiagnostics } = await import(
    pathToFileURL(htmlEntry).href
  );
  const { cjkEmphasisPlugin: streamCjkPlugin } = await import(pathToFileURL(streamEntry).href);
  const { renderMarkdown } = await import(pathToFileURL(docEntry).href);

  const mdHtml = new MarkdownIt({ html: true }).use(markdownItHtml);
  const mdHtmlBreaks = new MarkdownIt({ html: true, breaks: true }).use(markdownItHtml);
  const mdStream = new MarkdownIt({ html: true }).use(streamCjkPlugin);
  const mdStreamBreaks = new MarkdownIt({ html: true, breaks: true }).use(streamCjkPlugin);

  const rows = [];
  for (const c of fixture.cjkEmphasisCases ?? []) {
    const useBreaks = Boolean(c.breaks);
    const htmlOut = renderMarkdownWithHtml(c.markdown, useBreaks ? mdHtmlBreaks : mdHtml).html;
    const streamOut = c.markdown.includes("html preview")
      ? htmlOut
      : (useBreaks ? mdStreamBreaks : mdStream).render(c.markdown);
    const docOut = renderMarkdown(c.markdown, { breaks: useBreaks }).bodyHtml;

    const checkText = (out, checkRaw) => {
      for (const s of c.expectedContains ?? []) {
        if (!out.includes(s)) return false;
      }
      if (checkRaw) {
        for (const s of c.expectedRawContains ?? []) {
          if (!out.includes(s)) return false;
        }
      }
      for (const s of c.expectedNotContains ?? []) {
        if (out.includes(s)) return false;
      }
      return true;
    };

    const htmlOk = checkText(htmlOut, true);
    const streamOk = checkText(streamOut, true);
    const docOk = checkText(docOut, false);
    const passed = htmlOk && streamOk && docOk;
    if (!passed) globalOk = false;
    rows.push([
      c.id,
      c.kind,
      htmlOk ? "OK" : "FAIL",
      streamOk ? "OK" : "FAIL",
      docOk ? "OK" : "FAIL",
      passed ? "一致" : "不一致"
    ]);
  }

  for (const c of fixture.securityCardCases ?? []) {
    const htmlRes = renderMarkdownWithHtml(c.markdown, mdHtml, {
      policy: { detailsMode: c.detailsMode ?? "native" }
    });
    const docRes = renderMarkdown(c.markdown, {
      detailsMode: c.detailsMode ?? "native"
    });
    const htmlSummary = summarizeHtmlDiagnostics(htmlRes.diagnostics);
    const docSummary = docRes.htmlDiagnosticsSummary;

    const checkCard = (html, diagList, summary) => {
      for (const s of c.expectedContains ?? []) {
        if (!html.includes(s)) return false;
      }
      for (const s of c.expectedNotContains ?? []) {
        if (html.includes(s)) return false;
      }
      const diagJson = JSON.stringify(diagList);
      for (const secret of c.canaries ?? []) {
        if (html.includes(secret) || diagJson.includes(secret)) return false;
      }
      if (typeof c.expectedOpenDetailsCount === "number") {
        const openCount = (html.match(/<details open="">/gu) ?? []).length;
        if (openCount !== c.expectedOpenDetailsCount) return false;
      }
      if (!summary) return false;
      const cat = summary.categories;
      const catSum =
        cat.blockedTags + cat.blockedEventAttrs + cat.blockedUrls + cat.blockedCss + cat.otherBlocked;
      if (summary.blockedTotal !== catSum) return false;
      for (const [k, minVal] of Object.entries(c.minBlockedCategories ?? {})) {
        if ((cat[k] ?? 0) < minVal) return false;
      }
      return true;
    };

    const htmlOk = checkCard(htmlRes.html, htmlRes.diagnostics, htmlSummary);
    const docOk = checkCard(docRes.bodyHtml, docRes.htmlDiagnostics ?? [], docSummary);
    const passed = htmlOk && docOk;
    if (!passed) globalOk = false;
    rows.push([
      c.id,
      "security",
      htmlOk ? `OK(${htmlSummary.blockedTotal})` : "FAIL",
      "N/A",
      docOk ? `OK(${docSummary?.blockedTotal ?? 0})` : "FAIL",
      passed ? "一致" : "不一致"
    ]);
  }

  console.log(`HTML / CJK 强调 / 安全脱敏诊断黄金契约校验（共 ${rows.length} 条用例）：\n`);
  printTable(["用例 ID", "类型", "markdown-html", "markdown-stream", "markdown-document", "结论"], rows);
}

process.exit(globalOk ? 0 : 1);
