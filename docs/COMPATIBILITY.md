# 版本兼容矩阵

最后更新：2026-12-23

本文档记录 `markdown-kit` 当前锁定的各子仓库、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态子仓实行严格锁步统一版本发布；`v0.8.2` 修复 Mermaid 官方 YAML frontmatter 回归（`markdown-mermaid`、`markdown-mermaid-py`、`markdown-document` 支持保留闭合 frontmatter、拦截 block/flow `securityLevel`、拒绝孤立 `---` 与双段 frontmatter，Mermaid v1 契约增至 23/23），拆分 `markdown-echarts` 零 `zod` `core-metadata.ts`（`./studio` 零 `zod`），并新增收编第 15 个 L0 子仓 `markdown-html`（`@tidaltolabs/markdown-html@0.8.2`），全部 **16 个公开包（13 个 npm 包 + 3 个 PyPI 包）** 锁步对齐至 `0.8.2`。

## 一、子仓库演进基线（v0.8.2）

| 子仓库 | 层级 | 运行时 | 版本 | 说明 |
| --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `0.8.2` | 拆分零 `zod` `src/theme/core-metadata.ts`，`./studio` 可达运行时依赖零 `zod`（逐文件 100% 覆盖率，tag `46a517f`） |
| `markdown-echarts-py` | L0 | Python | `0.8.2` | 含 `graph` `nodes` 别名支持与 PEP 639 元数据清理；锁步对齐 `v0.8.2`（tag `561b94f`） |
| `markdown-mermaid-py` | L0 | Python | `0.8.2` | 同步支持闭合 YAML frontmatter 透传，拒绝孤立 `---`、双段 frontmatter 与 block/flow `securityLevel`（tag `13cfaac`） |
| `morphdoc-py` | L0 | Python | `0.8.2` | 保持 `httpx>=0.27,<1.0`；锁步对齐 `v0.8.2`（tag `4f99054`） |
| `markdown-mermaid` | L0 | Node | `0.8.2` | 新增导出 `splitMermaidFrontmatter` / `hasUnsafeFrontmatterConfig`，统一修复 `sanitizer`/`validator`/`studio`（tag `18f53db`） |
| `markdown-html` | L0 | Node | `0.8.2` | 新增独立 L0 同构包（围栏保护、双向混合嵌套、AST Scoped CSS 与 GitHub README 顶部适配，tag `v0.8.2` / `c39aafb`） |
| `table-export` | L0 | Node | `0.8.2` | 锁步对齐 `v0.8.2`（tag `67179aa`） |
| `markdown-themes` | L0 | Node | `0.8.2` | 15 套内置 `theme.json` 同步升至 `0.8.2` 并通过 100% 覆盖率（tag `eb8df13`） |
| `markdown-stream` | L0 | Node | `0.8.2` | 锁步对齐 `v0.8.2`（tag `3ece1a6`） |
| `markdown-font-pack` | L0 | Node | `0.8.2` | 锁步对齐 `v0.8.2`（tag `54c2282`） |
| `markdown-block-styler` | L1 | Node | `0.8.2` | 对齐 L0 `0.8.2`（tag `8456437`） |
| `paging-engine` | L1 | Node | `0.8.2` | 对齐 L0 `0.8.2`（tag `bf68e11`） |
| `paging-pdf` | L2 | Node | `0.8.2` | 对齐 L1 `0.8.2`（tag `e78b762`） |
| `markdown-document` | L2 | Node | `0.8.2` | `resolveMermaidLayout` 与 `detectMermaidSubtypeLabel` 跳过闭合 YAML frontmatter；对齐 L0/L1 `0.8.2`（tag `1fde6ff`） |
| `markdown-docx` | L2 | Node | `0.8.2` | 对齐 L0/L1/L2 `0.8.2`（tag `0b591df`） |

## 二、公开 npm 包清单（共 13 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.8.2` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.8.2` |
| `markdown-themes` | `@tidaltolabs/markdown-themes` | `0.8.2` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.8.2` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.8.2` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.8.2` |
| `markdown-html` | `@tidaltolabs/markdown-html` | `0.8.2` |
| `table-export` | `@tidaltolabs/table-export` | `0.8.2` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.8.2` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.8.2` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.8.2` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.8.2` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.8.2` |

> 说明：自 `v0.7.0` 起新增 `@tidaltolabs/markdown-themes`（整合原 `markdown-themes-engine` 与 15 套主题包），原 `markdown-paging` / `markdown-paging-echarts` / `markdown-paging-mermaid` 收口并入 `@tidaltolabs/paging-engine` 子路径。自 `v0.8.0` 起，`@tidaltolabs/markdown-echarts/browser` 为零顶层副作用，直接调用 `defaultEChartsEngine.init()` 须先 `await ensureSeriesRegistered(option)` 或引入 `@tidaltolabs/markdown-echarts/register-all`。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 |
| --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.8.2` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.8.2` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.8.2` |

## 四、跨仓依赖对齐说明

经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 **16 个公开包**统一锁定为 `0.8.2`，且不存在任何 L0→L2 反向兼容例外或跨仓版本漂移。
