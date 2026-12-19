# 版本兼容矩阵

最后更新：2026-12-19

本文档记录 `markdown-kit` 当前锁定的各子仓库、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态全部 14 个子仓实行严格锁步统一版本发布；`v0.8.0` 完成了 `markdown-themes`/`markdown-echarts`/`markdown-mermaid` 的按需加载与 `./studio` 内收、`markdown-document` 新增 `./node`/`./front-matter`/`./source`、`markdown-docx` 新增媒体准备与主题 Token 协调器，以及 `markdown-echarts-py` 与 `morphdoc-py` 契约增强，全部 **15 个公开包（12 个 npm 包 + 3 个 PyPI 包）** 锁步对齐至 `0.8.0`。

## 一、子仓库演进基线（v0.8.0）

| 子仓库 | 层级 | 运行时 | 版本 | 说明 |
| --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `0.8.0` | 拆分 36 套官方原生主题按需加载（`./themes/*`）；新增 `./register-all` 与 `./studio`；`browser/engine.ts` 改为零顶层副作用按需懒注册；收紧 `sideEffects`（`./dist/register-all.js`、`./dist/browser/canvas-engine.js`、`./styles/*.css`） |
| `markdown-echarts-py` | L0 | Python | `0.8.0` | `is_all_zero_option` 增强 `treat_empty_as_zero`、`dataset.source` 与 `sankey`/`graph`；`compute_chart_fingerprint` 支持多 `xAxis` 与排序；`TableChartPolicy` 新增 `normalize_yyyymm_time_axis`（先 `strip()` 且不误吞数值时间表头列）；`EChartsToolkit` 透传 `policy` |
| `markdown-mermaid-py` | L0 | Python | `0.8.0` | 随全生态锁步升版至 `0.8.0`，维持 Mermaid v1 16/16 字节级一致 |
| `morphdoc-py` | L0 | Python | `0.8.0` | `RenderRequest` 新增 `breaks`/`enable_block_styler`；`RenderJobInfo` 新增 `progress`/`page_count`/`render_ms`/`diagnostics`/`expires_at`（补 `math.isfinite` 与 `bytearray` 防御）；`normalize_themes_payload` 保留扩展字段 |
| `markdown-mermaid` | L0 | Node | `0.8.0` | 按需导入 `@mermaid-js/layout-elk`（仅 `ctx.layout === "elk"`）；新增 `./studio`；模块级 `WeakMap` 消除多渲染器单例配置串扰 |
| `table-export` | L0 | Node | `0.8.0` | 随全生态锁步升版至 `0.8.0` |
| `markdown-themes` | L0 | Node | `0.8.0` | 新增 `ThemeEngine.register(def, { override? })`、`./node` 本地主题扫描（拦截越界与自环）、零 `zod` `./styles` 子路径与 `mountThemeStyle` FNV-1a LRU 缓存 |
| `markdown-stream` | L0 | Node | `0.8.0` | 闭合表格新增 LRU 派生缓存（强类型 `InlineToken`）与 `transformSettledSegment`；保持 `splitParagraphs` 默认 `false` 向后兼容 |
| `markdown-font-pack` | L0 | Node | `0.8.0` | 随全生态锁步升版至 `0.8.0` |
| `markdown-block-styler` | L1 | Node | `0.8.0` | 对齐 L0 `0.8.0`（`.md-bs-callout` `(0,2,0)/(0,3,0)` 优先级与 `sideEffects: ["./styles/*.css"]`） |
| `paging-engine` | L1 | Node | `0.8.0` | 对齐 L0 `0.8.0`（30/30 测试文件、216/216 用例、100% 覆盖率） |
| `paging-pdf` | L2 | Node | `0.8.0` | 对齐 L1 `0.8.0` |
| `markdown-document` | L2 | Node | `0.8.0` | 新增 `./node`（`createDocumentThemeRegistry` 兼容 `docxFonts.faces`/`docx.fonts`、`createSafeImageResolver` 含 Happy Eyeballs 兼容的 pinned-IP 防 DNS 重绑定与 SVG 加固）、`./front-matter` 与 `./source` |
| `markdown-docx` | L2 | Node | `0.8.0` | `./engine` 新增媒体尺寸/PNG 校验/打包辅助，`./theme` 新增 `DocxThemeTokenCoordinator` 与 `invalidate()` 代际保护，对齐 L0/L1/L2 `0.8.0` |

## 二、公开 npm 包清单（共 12 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.8.0` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.8.0` |
| `markdown-themes` | `@tidaltolabs/markdown-themes` | `0.8.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.8.0` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.8.0` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.8.0` |
| `table-export` | `@tidaltolabs/table-export` | `0.8.0` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.8.0` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.8.0` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.8.0` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.8.0` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.8.0` |

> 说明：自 `v0.7.0` 起新增 `@tidaltolabs/markdown-themes`（整合原 `markdown-themes-engine` 与 15 套主题包），原 `markdown-paging` / `markdown-paging-echarts` / `markdown-paging-mermaid` 收口并入 `@tidaltolabs/paging-engine` 子路径。自 `v0.8.0` 起，`@tidaltolabs/markdown-echarts/browser` 为零顶层副作用，直接调用 `defaultEChartsEngine.init()` 须先 `await ensureSeriesRegistered(option)` 或引入 `@tidaltolabs/markdown-echarts/register-all`。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 |
| --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.8.0` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.8.0` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.8.0` |

## 四、跨仓依赖对齐说明

经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 **15 个公开包**统一锁定为 `0.8.0`，且不存在任何 L0→L2 反向兼容例外或跨仓版本漂移。
