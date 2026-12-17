# 版本兼容矩阵

最后更新：2026-12-17

本文档记录 `markdown-kit` 当前锁定的各子仓库、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态全部 14 个子仓实行严格锁步统一版本发布；`v0.7.2` 聚焦双下游生产消费反馈闭环（`markdown-themes` 嵌入式容器与独立文档 860px 宽度解耦、`markdown-echarts-py` 确定性 X 轴优先级打分与非比率/短编码配置扩展、`markdown-stream` URL 编码反斜杠 `/%5c` 防护与 `computeNoWrapColumns` 对齐/宽表选项、`markdown-block-styler` `BLOCK_STYLER_CSS` 纯 ESM 导出），全部 **15 个公开包（12 个 npm 包 + 3 个 PyPI 包）** 锁步对齐至 `0.7.2`。

## 一、子仓库演进基线（v0.7.2）

| 子仓库 | 层级 | 运行时 | 版本 | 说明 |
| --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `0.7.2` | 随全生态锁步升版至 `0.7.2` |
| `markdown-echarts-py` | L0 | Python | `0.7.2` | `TableChartPolicy` 新增 `extra_non_ratio_tokens` / `extra_id_value_patterns`（短编码正则校验）；默认 `_NON_RATIO_TOKENS` 扩充生理/频率词；引入四档确定性 X 轴优先级打分（时间列 > 可读维度扩展 > CJK > 普通文本），时间轴跳过 `max_category_dup_ratio` 误拦 |
| `markdown-mermaid-py` | L0 | Python | `0.7.2` | 随全生态锁步升版至 `0.7.2`，维持 Mermaid v1 16/16 字节级一致 |
| `morphdoc-py` | L0 | Python | `0.7.2` | 随全生态锁步升版至 `0.7.2` |
| `markdown-mermaid` | L0 | Node | `0.7.2` | 随全生态锁步升版至 `0.7.2`，维持 Mermaid v1 16/16 字节级一致 |
| `table-export` | L0 | Node | `0.7.2` | 随全生态锁步升版至 `0.7.2` |
| `markdown-themes` | L0 | Node | `0.7.2` | 将 `slate` / `typora-like` 的 `width: min(100%, 860px); margin: 0 auto;` 剥离至 `#write.md-standalone` 并在打印规则补充 `#write, #write.md-standalone`，消除嵌入式聊天容器被强制压窄居中问题 |
| `markdown-stream` | L0 | Node | `0.7.2` | `isSafeInlineHref` 补拦 `%5c` / `/%5c` 编码反斜杠绕过；`computeNoWrapColumns` 新增 `alignments` 与 `onlyWhenWideColumnExists` 兼容选项，并在表头超宽时短路降级 |
| `markdown-font-pack` | L0 | Node | `0.7.2` | 随全生态锁步升版至 `0.7.2` |
| `markdown-block-styler` | L1 | Node | `0.7.2` | 对齐 L0 `0.7.2` 依赖，新增纯 ESM 字符串常量 `BLOCK_STYLER_CSS`（支持根入口与 `./styles` 子路径导入），保留 `./styles.css` 向后兼容 |
| `paging-engine` | L1 | Node | `0.7.2` | 对齐 L0 `0.7.2` 依赖并全生态锁步升版至 `0.7.2` |
| `paging-pdf` | L2 | Node | `0.7.2` | 对齐 L1 `0.7.2` 依赖并全生态锁步升版至 `0.7.2` |
| `markdown-document` | L2 | Node | `0.7.2` | 对齐 L0/L1 `0.7.2` 依赖并全生态锁步升版至 `0.7.2` |
| `markdown-docx` | L2 | Node | `0.7.2` | 对齐 L0/L1/L2 `0.7.2` 依赖并全生态锁步升版至 `0.7.2` |

## 二、公开 npm 包清单（共 12 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.7.2` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.7.2` |
| `markdown-themes` | `@tidaltolabs/markdown-themes` | `0.7.2` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.7.2` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.7.2` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.7.2` |
| `table-export` | `@tidaltolabs/table-export` | `0.7.2` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.7.2` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.7.2` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.7.2` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.7.2` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.7.2` |

> 说明：自 `v0.7.0` 起新增 `@tidaltolabs/markdown-themes`（整合原 `markdown-themes-engine` 与 15 套主题包），原 `markdown-paging` / `markdown-paging-echarts` / `markdown-paging-mermaid` 收口并入 `@tidaltolabs/paging-engine` 子路径。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 |
| --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.7.2` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.7.2` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.7.2` |

## 四、跨仓依赖对齐说明

经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 **15 个公开包**统一锁定为 `0.7.2`，且不存在任何 L0→L2 反向兼容例外或跨仓版本漂移。
