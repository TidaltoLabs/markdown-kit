# 版本兼容矩阵

最后更新：2026-12-17

本文档记录 `markdown-kit` 当前锁定的各子仓库、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态全部 14 个子仓实行严格锁步统一版本发布；`v0.7.0` 完成主题 17 合 2（`@tidaltolabs/markdown-themes` + `@tidaltolabs/markdown-theme-assets`）、分页 4 合 1 + PDF 桥接（`@tidaltolabs/paging-engine`）及字体检查内收后，公开包精简为 **15 个（12 个 npm 包 + 3 个 PyPI 包）**，并与 `morphdoc-server@0.7.0` 保持同步。

## 一、子仓库演进基线（v0.7.0）

| 子仓库 | 层级 | 运行时 | 版本 | 说明 |
| --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `0.7.0` | 新增 `repairAiEChartsYaml` AI YAML 容错与单对象 `series` 归一化 |
| `markdown-echarts-py` | L0 | Python | `0.7.0` | 对齐 `UNKNOWN_THEME` 错误码、`repair_ai_echarts_yaml` 与 ECharts v1 19/19 契约 |
| `markdown-mermaid-py` | L0 | Python | `0.7.0` | 零依赖 Mermaid 安全校验与引号保护，与前端实现 Mermaid v1 16/16 字节一致 |
| `morphdoc-py` | L0 | Python | `0.7.0` | 新增 `deep_merge_config`、`locked_theme`、`wait_for_job`、统一魔数校验与 `ThemeSummary` 解析 |
| `markdown-mermaid` | L0 | Node | `0.7.0` | 新增 `src/sanitizer.ts`（`normalizeMermaidCode` / `MermaidFenceError`），与 Python 端字节级对齐 |
| `table-export` | L0 | Node | `0.7.0` | 新增 `exportTableSegment` 分段直出 CSV/XLSX 适配器 |
| `markdown-themes` | L0 | Node | `0.7.0` | 17 包合并收口为 `@tidaltolabs/markdown-themes`（内置 15 主题）+ `@tidaltolabs/markdown-theme-assets` |
| `markdown-stream` | L0 | Node | `0.7.0` | 增强 `remend` 行内代码掩码、段落拆分器、`inline` 行内解析与 `./chat` 对话流式助手 |
| `markdown-font-pack` | L0 | Node | `0.7.0` | 新增 `./inspector`（SFNT 检验）并彻底移除 L0→L2 对 `markdown-docx` 的反向 `peerDependencies` |
| `markdown-block-styler` | L1 | Node | `0.7.0` | 修复 `table_close` 传空 meta 缺陷，为代码块复制按钮补充 i18n 文案与无障碍标签配置 |
| `paging-engine` | L1 | Node | `0.7.0` | 4 子包合并并吸纳 PDF 驱动为单包 `@tidaltolabs/paging-engine`（8 个子路径出口），接入 `markdown-mermaid` 安全规范化 |
| `paging-pdf` | L2 | Node | `0.7.0` | 收口为薄兼容桥接包，透传重导出 `@tidaltolabs/paging-engine/pdf` 驱动 |
| `markdown-document` | L2 | Node | `0.7.0` | 消费 `@tidaltolabs/paging-engine/*` 子路径、统一 `.md-bs-callout` 契约并泛化本地链接/视口标识 |
| `markdown-docx` | L2 | Node | `0.7.0` | 复用 `@tidaltolabs/markdown-font-pack/inspector`，泛化 `md-docx-media:` / `MD_DOCX_*` 前缀并兼容历史别名 |

## 二、公开 npm 包清单（共 12 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.7.0` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.7.0` |
| `markdown-themes` | `@tidaltolabs/markdown-themes` | `0.7.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.7.0` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.7.0` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.7.0` |
| `table-export` | `@tidaltolabs/table-export` | `0.7.0` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.7.0` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.7.0` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.7.0` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.7.0` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.7.0` |

> 说明：自 `v0.7.0` 起新增 `@tidaltolabs/markdown-themes`（整合原 `markdown-themes-engine` 与 15 套主题包），原 `markdown-paging` / `markdown-paging-echarts` / `markdown-paging-mermaid` 收口并入 `@tidaltolabs/paging-engine` 子路径。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 |
| --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.7.0` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.7.0` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.7.0` |

## 四、跨仓依赖对齐说明

经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 **15 个公开包**统一锁定为 `0.7.0`，且不存在任何 L0→L2 反向兼容例外或跨仓版本漂移。
