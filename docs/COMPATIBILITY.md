# 版本兼容矩阵

最后更新：2026-12-18

本文档记录 `markdown-kit` 当前锁定的各子仓库、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态全部 14 个子仓实行严格锁步统一版本发布；`v0.7.3` 围绕全主题嵌入式容器兼容、组合样式零级联冲突、窄表/安全降级选项、双轴系列上限与 `MorphdocClient` 连接池/TLS 可配置收口（`markdown-themes`、`markdown-block-styler`、`markdown-stream`、`markdown-echarts-py`、`morphdoc-py`），全部 **15 个公开包（12 个 npm 包 + 3 个 PyPI 包）** 锁步对齐至 `0.7.3`。

## 一、子仓库演进基线（v0.7.3）

| 子仓库 | 层级 | 运行时 | 版本 | 说明 |
| --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `0.7.3` | 随全生态锁步升版至 `0.7.3` |
| `markdown-echarts-py` | L0 | Python | `0.7.3` | `TableChartPolicy` 新增 `dual_y_axis_max_series_per_side` 与 `dual_y_axis_chart_type`；`compute_chart_fingerprint` 支持 `type == "pie"` 数据规范排序；全生态锁步升版至 `0.7.3` |
| `markdown-mermaid-py` | L0 | Python | `0.7.3` | 随全生态锁步升版至 `0.7.3`，维持 Mermaid v1 16/16 字节级一致 |
| `morphdoc-py` | L0 | Python | `0.7.3` | `MorphdocClient` 新增 `http_limits` 与 `verify` 并统一经 `_build_http_client()` 透传（含 `loop_isolated_client=True` 模式） |
| `markdown-mermaid` | L0 | Node | `0.7.3` | 随全生态锁步升版至 `0.7.3`，维持 Mermaid v1 16/16 字节级一致 |
| `table-export` | L0 | Node | `0.7.3` | 随全生态锁步升版至 `0.7.3` |
| `markdown-themes` | L0 | Node | `0.7.3` | 完成 `typora-github`/`typora-pixyll`/`typora-whitey` 嵌入式定宽与 `margin: auto` 解耦及 `@media print` `#write.md-standalone` 重置，15/15 套内置主题零裸根定宽/居中泄漏；`@tidaltolabs/markdown-themes/browser` 新增 `mountStaticStyle()` 与 `extraCss`/`scopeExtraCss` |
| `markdown-stream` | L0 | Node | `0.7.3` | `parseInlineTokens` 新增 `unsafeLinkFallback?: "label" | "raw"`；`computeNoWrapColumns` 新增 `alwaysNoWrapRightAligned?: boolean` |
| `markdown-font-pack` | L0 | Node | `0.7.3` | 随全生态锁步升版至 `0.7.3` |
| `markdown-block-styler` | L1 | Node | `0.7.3` | 将结构复位选择器提升至 `(0, 2, 1)` 并补充表格 `border: 0;`，确保与全部 `markdown-themes` 组合挂载零级联冲突；对齐 `0.7.3` |
| `paging-engine` | L1 | Node | `0.7.3` | 对齐 L0 `0.7.3` 依赖并全生态锁步升版至 `0.7.3` |
| `paging-pdf` | L2 | Node | `0.7.3` | 对齐 L1 `0.7.3` 依赖并全生态锁步升版至 `0.7.3` |
| `markdown-document` | L2 | Node | `0.7.3` | 对齐 L0/L1 `0.7.3` 依赖并全生态锁步升版至 `0.7.3` |
| `markdown-docx` | L2 | Node | `0.7.3` | 对齐 L0/L1/L2 `0.7.3` 依赖并全生态锁步升版至 `0.7.3` |

## 二、公开 npm 包清单（共 12 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.7.3` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.7.3` |
| `markdown-themes` | `@tidaltolabs/markdown-themes` | `0.7.3` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.7.3` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.7.3` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.7.3` |
| `table-export` | `@tidaltolabs/table-export` | `0.7.3` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.7.3` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.7.3` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.7.3` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.7.3` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.7.3` |

> 说明：自 `v0.7.0` 起新增 `@tidaltolabs/markdown-themes`（整合原 `markdown-themes-engine` 与 15 套主题包），原 `markdown-paging` / `markdown-paging-echarts` / `markdown-paging-mermaid` 收口并入 `@tidaltolabs/paging-engine` 子路径。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 |
| --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.7.3` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.7.3` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.7.3` |

## 四、跨仓依赖对齐说明

经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 **15 个公开包**统一锁定为 `0.7.3`，且不存在任何 L0→L2 反向兼容例外或跨仓版本漂移。
