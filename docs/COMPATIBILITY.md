# 版本兼容矩阵

最后更新：2026-12-18

本文档记录 `markdown-kit` 当前锁定的各子仓库、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态全部 14 个子仓实行严格锁步统一版本发布；`v0.7.4` 围绕 CSS 优先级最终收口（`.md-bs-callout` 提权至 `(0,2,0)/(0,3,0)`）、全 12 npm 包精准 `sideEffects` Tree-shaking 与 `zod` 统一 `^4.3.6`、`morphdoc-py` `py.typed` 补齐及 `TableChartPolicy` 文档边界标注收口，全部 **15 个公开包（12 个 npm 包 + 3 个 PyPI 包）** 锁步对齐至 `0.7.4`。

## 一、子仓库演进基线（v0.7.4）

| 子仓库 | 层级 | 运行时 | 版本 | 说明 |
| --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `0.7.4` | 声明精确 `sideEffects`（`./dist/browser.js`、`./dist/browser/engine.js`、`./dist/browser/canvas-engine.js`、`./styles/*.css`）并将 `zod` 统一至 `^4.3.6` |
| `markdown-echarts-py` | L0 | Python | `0.7.4` | `TableChartPolicy` 文档明确标注 `max_series` 先于双轴拆分生效；全生态锁步升版至 `0.7.4` |
| `markdown-mermaid-py` | L0 | Python | `0.7.4` | 随全生态锁步升版至 `0.7.4`，维持 Mermaid v1 16/16 字节级一致 |
| `morphdoc-py` | L0 | Python | `0.7.4` | 补齐 PEP 561 `py.typed` 标记文件并通过打包 wheel 验证 |
| `markdown-mermaid` | L0 | Node | `0.7.4` | 随全生态锁步升版至 `0.7.4`，维持 Mermaid v1 16/16 字节级一致 |
| `table-export` | L0 | Node | `0.7.4` | 随全生态锁步升版至 `0.7.4` |
| `markdown-themes` | L0 | Node | `0.7.4` | `@tidaltolabs/markdown-themes` 声明 `sideEffects: ["./themes/**/*.css"]`、`markdown-theme-assets` 声明 `sideEffects: false`，锁步升版至 `0.7.4` |
| `markdown-stream` | L0 | Node | `0.7.4` | 补齐 `"sideEffects": false` 声明并全生态锁步升版至 `0.7.4` |
| `markdown-font-pack` | L0 | Node | `0.7.4` | 补齐 `"sideEffects": false` 声明并全生态锁步升版至 `0.7.4` |
| `markdown-block-styler` | L1 | Node | `0.7.4` | `.md-bs-callout` 与 4 类变体统一提权为 `(0,2,0)/(0,3,0)`，兼容 `div`/`blockquote` 且高于主题 `blockquote`；补齐 `sideEffects: ["./styles/*.css"]` |
| `paging-engine` | L1 | Node | `0.7.4` | 精准声明 `sideEffects`（`./dist/paged-inline-style-guard.js`、`./dist/paged-table-handler.js`），对齐 L0 `0.7.4` |
| `paging-pdf` | L2 | Node | `0.7.4` | 补齐 `"sideEffects": false`，对齐 L1 `0.7.4` |
| `markdown-document` | L2 | Node | `0.7.4` | 补齐 `"sideEffects": false`，对齐 L0/L1 `0.7.4` |
| `markdown-docx` | L2 | Node | `0.7.4` | 补齐 `"sideEffects": false`，对齐 L0/L1/L2 `0.7.4` |

## 二、公开 npm 包清单（共 12 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.7.4` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.7.4` |
| `markdown-themes` | `@tidaltolabs/markdown-themes` | `0.7.4` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.7.4` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.7.4` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.7.4` |
| `table-export` | `@tidaltolabs/table-export` | `0.7.4` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.7.4` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.7.4` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.7.4` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.7.4` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.7.4` |

> 说明：自 `v0.7.0` 起新增 `@tidaltolabs/markdown-themes`（整合原 `markdown-themes-engine` 与 15 套主题包），原 `markdown-paging` / `markdown-paging-echarts` / `markdown-paging-mermaid` 收口并入 `@tidaltolabs/paging-engine` 子路径。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 |
| --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.7.4` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.7.4` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.7.4` |

## 四、跨仓依赖对齐说明

经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 **15 个公开包**统一锁定为 `0.7.4`，且不存在任何 L0→L2 反向兼容例外或跨仓版本漂移。
