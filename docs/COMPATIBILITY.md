# 版本兼容矩阵

最后更新：2026-12-26

本文档记录 `markdown-kit` 当前锁定的各子仓库、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态子仓实行严格锁步统一版本发布；`v0.9.1` 补齐 CommonMark §6.2 CJK 强调修复（`cjkEmphasisPlugin` / `fixCjkEmphasis`，零 `\u200B`、O(n) 线性复杂度）、HTML 卡片安全白名单与脱敏诊断汇总（`summarizeHtmlDiagnostics`），以及 Paged.js `.md-html-block` 防跨页与 `details > summary` 4 选择器兼容修复，并新增 `html-cjk-security-v1` 共享黄金契约夹具。全部 **16 个公开包（13 个 npm 包 + 3 个 PyPI 包）** 锁步对齐至 `0.9.1`。

## 一、子仓库演进基线（v0.9.1）

| 子仓库 | 层级 | 运行时 | 版本 | 说明 |
| --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `0.9.1` | 锁步对齐 `v0.9.1`（tag `v0.9.1` / `1ebd107`） |
| `markdown-echarts-py` | L0 | Python | `0.9.1` | 锁步对齐 `v0.9.1`（tag `v0.9.1` / `cc57bc3`） |
| `markdown-mermaid-py` | L0 | Python | `0.9.1` | 锁步对齐 `v0.9.1`（tag `v0.9.1` / `2e60c3d`） |
| `morphdoc-py` | L0 | Python | `0.9.1` | 锁步对齐 `v0.9.1`（tag `v0.9.1` / `3fa4c0c`） |
| `markdown-mermaid` | L0 | Node | `0.9.1` | 锁步对齐 `v0.9.1`（tag `v0.9.1` / `6e3517d`） |
| `markdown-html` | L0 | Node | `0.9.1` | 新增 `cjkEmphasisPlugin`、`summarizeHtmlDiagnostics`、脱敏诊断、`-moz-element`/`image`/`-webkit-cross-fade` 拦截与 Paged.js 分页选择器修复（tag `v0.9.1` / `00413d0`） |
| `table-export` | L0 | Node | `0.9.1` | 锁步对齐 `v0.9.1`（tag `v0.9.1` / `d290d97`） |
| `markdown-themes` | L0 | Node | `0.9.1` | 15 套内置 `theme.json` 同步升至 `0.9.1`（tag `v0.9.1` / `efd86ac`） |
| `markdown-stream` | L0 | Node | `0.9.1` | 新增零依赖同源 `cjkEmphasisPlugin`、修复 `remendStreamingMarkdown` 单星号闭合边界（tag `v0.9.1` / `2c2d244`） |
| `markdown-font-pack` | L0 | Node | `0.9.1` | 锁步对齐 `v0.9.1`（tag `v0.9.1` / `32c9cfe`） |
| `markdown-block-styler` | L1 | Node | `0.9.1` | 对齐 L0 `0.9.1`（tag `v0.9.1` / `278cae2`） |
| `paging-engine` | L1 | Node | `0.9.1` | 对齐 L0 `0.9.1`（tag `v0.9.1` / `0ec48d5`） |
| `paging-pdf` | L2 | Node | `0.9.1` | 对齐 L1 `0.9.1`（tag `v0.9.1` / `512ae9d`） |
| `markdown-document` | L2 | Node | `0.9.1` | 接入 `markdown-html@0.9.1`，新增 `htmlDiagnosticsSummary`、再导出 CJK/诊断 API 并同步 Paged.js 分页基底样式（tag `v0.9.1` / `b7abc87`） |
| `markdown-docx` | L2 | Node | `0.9.1` | 对齐 L0/L1/L2 `0.9.1`（tag `v0.9.1` / `cb8c136`） |

## 二、公开 npm 包清单（共 13 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.9.1` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.9.1` |
| `markdown-themes` | `@tidaltolabs/markdown-themes` | `0.9.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.9.1` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.9.1` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.9.1` |
| `markdown-html` | `@tidaltolabs/markdown-html` | `0.9.1` |
| `table-export` | `@tidaltolabs/table-export` | `0.9.1` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.9.1` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.9.1` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.9.1` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.9.1` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.9.1` |

> 说明：自 `v0.7.0` 起新增 `@tidaltolabs/markdown-themes`（整合原 `markdown-themes-engine` 与 15 套主题包），原 `markdown-paging` / `markdown-paging-echarts` / `markdown-paging-mermaid` 收口并入 `@tidaltolabs/paging-engine` 子路径。自 `v0.8.0` 起，`@tidaltolabs/markdown-echarts/browser` 为零顶层副作用，直接调用 `defaultEChartsEngine.init()` 须先 `await ensureSeriesRegistered(option)` 或引入 `@tidaltolabs/markdown-echarts/register-all`。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 |
| --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.9.1` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.9.1` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.9.1` |

## 四、跨仓依赖对齐说明

经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 **16 个公开包**统一锁定为 `0.9.1`，且不存在任何 L0→L2 反向兼容例外或跨仓版本漂移。
