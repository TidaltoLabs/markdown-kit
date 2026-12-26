# 版本兼容矩阵

最后更新：2026-12-26

本文档记录 `markdown-kit` 当前锁定的各子仓库、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态子仓实行严格锁步统一版本发布；`v0.9.2` 基于零 HTML 注入的 `html_block` 源码偏移区间追踪（`renderMarkdownTrackingHtmlBlocks` + `parse5` `sourceCodeLocationInfo`）彻底修复 `renderMarkdownWithHtml` 与 `markdown-document` 对反转义语法及 `breaks: true` 多行 `$$` 公式的二次渲染缺陷，并扩充 `html-cjk-security-v1` 黄金契约至 17 条用例。全部 **16 个公开包（13 个 npm 包 + 3 个 PyPI 包）** 锁步对齐至 `0.9.2`。

## 一、子仓库演进基线（v0.9.2）

| 子仓库 | 层级 | 运行时 | 版本 | 说明 |
| --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `0.9.2` | 锁步对齐 `v0.9.2`（tag `v0.9.2` / `d89d9fd`） |
| `markdown-echarts-py` | L0 | Python | `0.9.2` | 锁步对齐 `v0.9.2`（tag `v0.9.2` / `b3edadd`） |
| `markdown-mermaid-py` | L0 | Python | `0.9.2` | 锁步对齐 `v0.9.2`（tag `v0.9.2` / `f37c913`） |
| `morphdoc-py` | L0 | Python | `0.9.2` | 锁步对齐 `v0.9.2`（tag `v0.9.2` / `8876fa7`） |
| `markdown-mermaid` | L0 | Node | `0.9.2` | 锁步对齐 `v0.9.2`（tag `v0.9.2` / `a0bea7a`） |
| `markdown-html` | L0 | Node | `0.9.2` | 新增 `html_block` 源码区间隔离消除二次渲染、块内反转义与边界换行保护（tag `v0.9.2` / `22d944a`） |
| `table-export` | L0 | Node | `0.9.2` | 锁步对齐 `v0.9.2`（tag `v0.9.2` / `6f568b0`） |
| `markdown-themes` | L0 | Node | `0.9.2` | 15 套内置 `theme.json` 及生成 ESM 模块同步升至 `0.9.2`（tag `v0.9.2` / `8cd06bd`） |
| `markdown-stream` | L0 | Node | `0.9.2` | 锁步对齐 `v0.9.2`（tag `v0.9.2` / `2d97baa`） |
| `markdown-font-pack` | L0 | Node | `0.9.2` | 锁步对齐 `v0.9.2`（tag `v0.9.2` / `23009d2`） |
| `markdown-block-styler` | L1 | Node | `0.9.2` | 对齐 L0 `0.9.2`（tag `v0.9.2` / `079cbcb`） |
| `paging-engine` | L1 | Node | `0.9.2` | 对齐 L0 `0.9.2`（tag `v0.9.2` / `3661a26`） |
| `paging-pdf` | L2 | Node | `0.9.2` | 对齐 L1 `0.9.2`（tag `v0.9.2` / `f946510`） |
| `markdown-document` | L2 | Node | `0.9.2` | 统一复用 `renderMarkdownWithHtml` 消除二次渲染路径并对齐全部依赖至 `0.9.2`（tag `v0.9.2` / `04701d4`） |
| `markdown-docx` | L2 | Node | `0.9.2` | 对齐 L0/L1/L2 `0.9.2`（tag `v0.9.2` / `a196a2e`） |

## 二、公开 npm 包清单（共 13 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.9.2` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.9.2` |
| `markdown-themes` | `@tidaltolabs/markdown-themes` | `0.9.2` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.9.2` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.9.2` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.9.2` |
| `markdown-html` | `@tidaltolabs/markdown-html` | `0.9.2` |
| `table-export` | `@tidaltolabs/table-export` | `0.9.2` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.9.2` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.9.2` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.9.2` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.9.2` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.9.2` |

> 说明：自 `v0.7.0` 起新增 `@tidaltolabs/markdown-themes`（整合原 `markdown-themes-engine` 与 15 套主题包），原 `markdown-paging` / `markdown-paging-echarts` / `markdown-paging-mermaid` 收口并入 `@tidaltolabs/paging-engine` 子路径。自 `v0.8.0` 起，`@tidaltolabs/markdown-echarts/browser` 为零顶层副作用，直接调用 `defaultEChartsEngine.init()` 须先 `await ensureSeriesRegistered(option)` 或引入 `@tidaltolabs/markdown-echarts/register-all`。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 |
| --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.9.2` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.9.2` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.9.2` |

## 四、跨仓依赖对齐说明

经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 **16 个公开包**统一锁定为 `0.9.2`，且不存在任何 L0→L2 反向兼容例外或跨仓版本漂移。
