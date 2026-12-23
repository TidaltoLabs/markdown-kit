# 版本兼容矩阵

最后更新：2026-12-23

本文档记录 `markdown-kit` 当前锁定的各子仓库、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态子仓实行严格锁步统一版本发布；`v0.9.0` 完成 `markdown-html` → `markdown-document` → `markdown-docx` 跨仓集成与方案 C 分级混合 HTML→DOCX 路由（`htmlMode: "auto" | "snapshot" | "raw-text"`、随机化防伪造快照围栏、Class A/B/C 路由及 5 道真实 Pandoc `3.9.0.2` OOXML 验收门禁），修复缩进 HTML `<table>`/`<picture>`/`<details>` 内嵌图片提取缺陷与 `markdown-echarts-py` `types-PyYAML` 注解兼容性，全部 **16 个公开包（13 个 npm 包 + 3 个 PyPI 包）** 锁步对齐至 `0.9.0`。

## 一、子仓库演进基线（v0.9.0）

| 子仓库 | 层级 | 运行时 | 版本 | 说明 |
| --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `0.9.0` | 锁步对齐 `v0.9.0`（tag `v0.9.0` / `cef1212`） |
| `markdown-echarts-py` | L0 | Python | `0.9.0` | 适配新旧版本 `types-PyYAML` 的 `compose_node` 返回类型注解（tag `v0.9.0` / `1c695dd`） |
| `markdown-mermaid-py` | L0 | Python | `0.9.0` | 锁步对齐 `v0.9.0`（tag `v0.9.0` / `cce7f6d`） |
| `morphdoc-py` | L0 | Python | `0.9.0` | 锁步对齐 `v0.9.0`（tag `v0.9.0` / `bca71e9`） |
| `markdown-mermaid` | L0 | Node | `0.9.0` | 锁步对齐 `v0.9.0`（tag `v0.9.0` / `ec81427`） |
| `markdown-html` | L0 | Node | `0.9.0` | 新增 `./docx` 路由准备与防伪造快照围栏、修复缩进 HTML 表格/picture 图片提取、徽章 `max-height: 36px`（tag `v0.9.0` / `9a62138`） |
| `table-export` | L0 | Node | `0.9.0` | 锁步对齐 `v0.9.0`（tag `v0.9.0` / `48cd475`） |
| `markdown-themes` | L0 | Node | `0.9.0` | 15 套内置 `theme.json` 同步升至 `0.9.0`（tag `v0.9.0` / `d76e602`） |
| `markdown-stream` | L0 | Node | `0.9.0` | 锁步对齐 `v0.9.0`（tag `v0.9.0` / `a059855`） |
| `markdown-font-pack` | L0 | Node | `0.9.0` | 锁步对齐 `v0.9.0`（tag `v0.9.0` / `fadb5bc`） |
| `markdown-block-styler` | L1 | Node | `0.9.0` | 对齐 L0 `0.9.0`（tag `v0.9.0` / `98e56dc`） |
| `paging-engine` | L1 | Node | `0.9.0` | 对齐 L0 `0.9.0`（tag `v0.9.0` / `207f270`） |
| `paging-pdf` | L2 | Node | `0.9.0` | 对齐 L1 `0.9.0`（tag `v0.9.0` / `1ad94e8`） |
| `markdown-document` | L2 | Node | `0.9.0` | 深度接入 `@tidaltolabs/markdown-html@0.9.0`（默认 `rawHtml: "safe"`、分桶隔离、独立 `inlineEnv`、5 道深度门禁；tag `v0.9.0` / `ccd515b`） |
| `markdown-docx` | L2 | Node | `0.9.0` | 方案 C 分级混合 HTML→DOCX 路由、`htmlMode` 开关、随机化防伪造快照围栏与 5 道真实 Pandoc 门禁（tag `v0.9.0` / `d4d17ec`） |

## 二、公开 npm 包清单（共 13 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.9.0` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.9.0` |
| `markdown-themes` | `@tidaltolabs/markdown-themes` | `0.9.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.9.0` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.9.0` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.9.0` |
| `markdown-html` | `@tidaltolabs/markdown-html` | `0.9.0` |
| `table-export` | `@tidaltolabs/table-export` | `0.9.0` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.9.0` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.9.0` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.9.0` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.9.0` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.9.0` |

> 说明：自 `v0.7.0` 起新增 `@tidaltolabs/markdown-themes`（整合原 `markdown-themes-engine` 与 15 套主题包），原 `markdown-paging` / `markdown-paging-echarts` / `markdown-paging-mermaid` 收口并入 `@tidaltolabs/paging-engine` 子路径。自 `v0.8.0` 起，`@tidaltolabs/markdown-echarts/browser` 为零顶层副作用，直接调用 `defaultEChartsEngine.init()` 须先 `await ensureSeriesRegistered(option)` 或引入 `@tidaltolabs/markdown-echarts/register-all`。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 |
| --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.9.0` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.9.0` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.9.0` |

## 四、跨仓依赖对齐说明

经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 **16 个公开包**统一锁定为 `0.9.0`，且不存在任何 L0→L2 反向兼容例外或跨仓版本漂移。
