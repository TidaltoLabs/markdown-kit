import { existsSync } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** 总仓根目录绝对路径 */
export const ROOT_DIR = path.resolve(__dirname, "..");

/**
 * 按依赖拓扑（L0 -> L1 -> L2）排序的子仓库清单。
 *
 * @typedef {Object} RepoMeta
 * @property {string} name - 仓库名称与目录名
 * @property {string} path - 相对总仓根目录的子模块路径
 * @property {"L0"|"L1"|"L2"} layer - 依赖拓扑层级
 * @property {"node"|"python"} runtime - 子仓库运行时生态
 * @property {"verify"|"check"|"pytest"} verifyScript - 标准完整门禁脚本名
 * @property {string} description - 仓库职责简述
 */

/** @type {RepoMeta[]} */
export const REPOS = [
  {
    name: "markdown-echarts",
    path: "repos/markdown-echarts",
    layer: "L0",
    runtime: "node",
    verifyScript: "verify",
    description: "安全可验证的 ECharts YAML 围栏与浏览器 SVG/PNG 渲染库"
  },
  {
    name: "markdown-echarts-py",
    path: "repos/markdown-echarts-py",
    layer: "L0",
    runtime: "python",
    verifyScript: "pytest",
    description: "安全可验证的 ECharts Markdown 围栏解析与 AI 图表工具包（Python / PyPI）"
  },
  {
    name: "markdown-mermaid-py",
    path: "repos/markdown-mermaid-py",
    layer: "L0",
    runtime: "python",
    verifyScript: "pytest",
    description: "面向 AI 与 Markdown 的 Mermaid 安全校验与引号保护工具包（Python / PyPI）"
  },
  {
    name: "markdown-themes",
    path: "repos/markdown-themes",
    layer: "L0",
    runtime: "node",
    verifyScript: "check",
    description: "统一 Markdown 主题包（主题引擎 + 15 套官方内置主题）与可选公共字体资产包"
  },
  {
    name: "markdown-stream",
    path: "repos/markdown-stream",
    layer: "L0",
    runtime: "node",
    verifyScript: "verify",
    description: "框架无关的流式增量分块、防闪烁修补与自定义围栏渲染引擎"
  },
  {
    name: "markdown-font-pack",
    path: "repos/markdown-font-pack",
    layer: "L0",
    runtime: "node",
    verifyScript: "check",
    description: "宿主无关的受校验字体包协议、安全加载注册表与离线打包工具"
  },
  {
    name: "morphdoc-py",
    path: "repos/morphdoc-py",
    layer: "L0",
    runtime: "python",
    verifyScript: "pytest",
    description: "morphdoc-server 异步 Python SDK（分页 HTML 预览、PDF/DOCX 渲染与异步任务）"
  },
  {
    name: "markdown-mermaid",
    path: "repos/markdown-mermaid",
    layer: "L0",
    runtime: "node",
    verifyScript: "check",
    description: "面向 AI 与 Markdown 工作台的 Mermaid 安全沙箱校验、ELK 降级 Dagre 与串行渲染队列"
  },
  {
    name: "markdown-html",
    path: "repos/markdown-html",
    layer: "L0",
    runtime: "node",
    verifyScript: "verify",
    description: "安全同构 Markdown 内嵌 HTML 解析、围栏保护、双向混合嵌套与 Scoped CSS 编译库"
  },
  {
    name: "table-export",
    path: "repos/table-export",
    layer: "L0",
    runtime: "node",
    verifyScript: "check",
    description: "零运行时依赖的浏览器与 Node 通用 CSV/XLSX 表格导出库"
  },
  {
    name: "markdown-block-styler",
    path: "repos/markdown-block-styler",
    layer: "L1",
    runtime: "node",
    verifyScript: "verify",
    description: "markdown-it 声明式块级渲染注册表与可扩展自定义围栏插件"
  },
  {
    name: "paging-engine",
    path: "repos/paging-engine",
    layer: "L1",
    runtime: "node",
    verifyScript: "check",
    description: "基于 Paged.js 的浏览器分页引擎与 Markdown/图表/Mermaid 适配器"
  },
  {
    name: "paging-pdf",
    path: "repos/paging-pdf",
    layer: "L2",
    runtime: "node",
    verifyScript: "check",
    description: "基于分页结果的 Node.js (Playwright) 与 Electron PDF 导出驱动"
  },
  {
    name: "markdown-document",
    path: "repos/markdown-document",
    layer: "L2",
    runtime: "node",
    verifyScript: "check",
    description: "宿主无关导出配置、语义文档结构、安全渲染与分页运行时共享核心"
  },
  {
    name: "markdown-docx",
    path: "repos/markdown-docx",
    layer: "L2",
    runtime: "node",
    verifyScript: "check",
    description: "宿主无关 DOCX 协议、主题 Token 引擎、OOXML 变换与 Pandoc 运行时"
  }
];

/**
 * 获取子仓库绝对路径。
 *
 * @param {RepoMeta} repo - 子仓库元信息
 * @returns {string} 子仓库目录绝对路径
 */
export function getRepoDir(repo) {
  return path.join(ROOT_DIR, repo.path);
}

/**
 * 判断子仓库是否已在本地检出初始化。
 *
 * @param {RepoMeta} repo - 子仓库元信息
 * @returns {boolean} 已初始化返回 true
 */
export function isRepoInitialized(repo) {
  const dir = getRepoDir(repo);
  const manifestFile = repo.runtime === "python" ? "pyproject.toml" : "package.json";
  return existsSync(path.join(dir, ".git")) && existsSync(path.join(dir, manifestFile));
}

/**
 * 同步执行 Git 命令并捕获标准输出。
 *
 * @param {string[]} args - Git 子命令及参数
 * @param {string} [cwd=ROOT_DIR] - 工作目录
 * @returns {{ ok: boolean, status: number, stdout: string, stderr: string }} 执行结果
 */
export function runGit(args, cwd = ROOT_DIR) {
  const res = spawnSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"]
  });
  return {
    ok: res.status === 0,
    status: res.status ?? 1,
    stdout: (res.stdout ?? "").trimEnd(),
    stderr: (res.stderr ?? "").trimEnd()
  };
}

/**
 * 从命令行参数中解析 `--repo <name1,name2>` 与 `--runtime <node|python>`，
 * 返回筛选后的拓扑序子仓库列表。若未传筛选条件，返回全部仓库。
 *
 * @param {string[]} argv - 命令行参数列表（不含 node 与脚本路径）
 * @returns {RepoMeta[]} 筛选后的子仓库数组
 */
export function parseRepoFilter(argv) {
  const requested = [];
  const runtimes = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--repo" && argv[i + 1]) {
      requested.push(...argv[i + 1].split(",").map((s) => s.trim()).filter(Boolean));
      i += 1;
    } else if (arg.startsWith("--repo=")) {
      requested.push(...arg.slice("--repo=".length).split(",").map((s) => s.trim()).filter(Boolean));
    } else if (arg === "--runtime" && argv[i + 1]) {
      runtimes.push(...argv[i + 1].split(",").map((s) => s.trim().toLowerCase()).filter(Boolean));
      i += 1;
    } else if (arg.startsWith("--runtime=")) {
      runtimes.push(...arg.slice("--runtime=".length).split(",").map((s) => s.trim().toLowerCase()).filter(Boolean));
    }
  }

  if (runtimes.length > 0) {
    const validRuntimes = new Set(["node", "python"]);
    const unknownRt = runtimes.filter((rt) => !validRuntimes.has(rt));
    if (unknownRt.length > 0) {
      throw new Error(`未知运行时类型: ${unknownRt.join(", ")}。可选值: node, python`);
    }
  }

  if (requested.length > 0) {
    const validNames = new Set(REPOS.map((r) => r.name));
    const unknown = requested.filter((name) => !validNames.has(name));
    if (unknown.length > 0) {
      throw new Error(`未知子仓库名: ${unknown.join(", ")}。可选值: ${REPOS.map((r) => r.name).join(", ")}`);
    }
  }

  const selectedSet = requested.length > 0 ? new Set(requested) : null;
  const runtimeSet = runtimes.length > 0 ? new Set(runtimes) : null;

  return REPOS.filter((r) => {
    if (selectedSet && !selectedSet.has(r.name)) return false;
    if (runtimeSet && !runtimeSet.has(r.runtime)) return false;
    return true;
  });
}

/**
 * 将字符串按等宽控制台习惯对齐输出简单表格。
 *
 * @param {string[]} headers - 表头列
 * @param {string[][]} rows - 数据行
 */
export function printTable(headers, rows) {
  // 计算文本显示宽度（宽字符按 2 列计算，便于中英文混排对齐）
  const displayWidth = (text) => {
    let width = 0;
    for (const ch of String(text)) {
      const code = ch.codePointAt(0) ?? 0;
      width += code > 0xff ? 2 : 1;
    }
    return width;
  };
  const padEndDisplay = (text, targetWidth) => {
    const str = String(text);
    const diff = Math.max(0, targetWidth - displayWidth(str));
    return str + " ".repeat(diff);
  };

  const widths = headers.map((h, col) =>
    Math.max(displayWidth(h), ...rows.map((r) => displayWidth(r[col] ?? "")))
  );

  const formatRow = (cols) => cols.map((c, i) => padEndDisplay(c ?? "", widths[i])).join("  ");
  console.log(formatRow(headers));
  console.log(widths.map((w) => "-".repeat(w)).join("  "));
  for (const row of rows) {
    console.log(formatRow(row));
  }
}
