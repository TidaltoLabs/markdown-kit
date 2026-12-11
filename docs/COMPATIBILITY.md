# 版本兼容矩阵

最后更新：2026-12-11

本文档记录 `markdown-kit` 当前锁定的各子仓库基线提交、对应标签、公开 npm / PyPI 包清单及跨仓依赖对齐状态。

## 一、子仓库基线指针

| 子仓库 | 层级 | 运行时 | 锁定提交 | 标签 / 描述 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `66ee791458f4e176a584d140adab12d2ce5681bc` | `v0.5.3` | 自适应饼图半径与展开态系列覆写修复 |
| `markdown-echarts-py` | L0 | Python | `0e570d8af46f4b6307ba6e8f340cfddc9f23c8a8` | `v0.1.0` | Python ECharts 围栏校验、AI 图表工具与双语 i18n 基线 |
| `markdown-mermaid-py` | L0 | Python | `4183c8263b5f59174a1b6263c7fc601bd50afb0c` | `v0.1.0` | Python 零依赖 Mermaid 安全校验与引号保护基线 |
| `morphdoc-py` | L0 | Python | `main` | `v0.1.0` | `morphdoc-server` 异步 Python SDK（分页 HTML 预览 / PDF / DOCX） |
| `markdown-mermaid` | L0 | Node | `main` | `v0.1.0` | Mermaid 安全沙箱校验、ELK 降级 Dagre 与串行渲染队列 |
| `table-export` | L0 | Node | `main` | `v0.1.0` | 零运行时依赖通用 CSV / OOXML XLSX 表格导出库 |
| `markdown-themes` | L0 | Node | `cfabc96352bdf3d531894e3c96024ce7e753755d` | `v0.2.0-1-gcfabc96` | 含 `markdown-theme-slate` 在内的 15 套主题 |
| `markdown-stream` | L0 | Node | `755066acb68580c1ddf744999b8365880915850c` | `v0.1.0` | 首个流式引擎发行基线 |
| `markdown-block-styler` | L1 | Node | `5d031fba8cbdc789335fc7566ef422f0c9931d17` | `v0.1.0` | 首个块级注册表发行基线 |
| `paging-engine` | L1 | Node | `622635d6b3602d75ad276635dd2f5b5234371fa4` | `v0.2.2` | 严格图表统计派生基线 |
| `paging-pdf` | L2 | Node | `0f10b8fefea58eb0f069d175a9721de6e8aa6cb5` | `v0.2.0` | 独立导出驱动基线 |
| `markdown-document` | L2 | Node | `3142ce1c7e38a30d89b616ee8665647ee78bc648` | `v0.1.1` | 对齐 `@mdit/plugin-tex@1.0.2` + `katex@0.19.1`（npm 正式包 `0.1.1`） |
| `markdown-docx` | L2 | Node | `8fe83ef7413cd568ce7c8b693d8c37971f2ee054` | `v0.1.0` | 宿主无关 DOCX 协议、主题 Token、OOXML 变换与 Pandoc 运行时（npm 正式包 `0.1.0`） |

## 二、公开 npm 包清单（共 30 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.5.3` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.1.0` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.1.0` |
| `markdown-themes` | `@tidaltolabs/markdown-themes-engine` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-enterprise-red-simple` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-formal-feasibility` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-formal-regulation` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-formal-report` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-github` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-gov-red-letter` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-gov-red-standard` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-pixyll` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-red-briefing` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-slate` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-tender-blind` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-tender-business-blue` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-tender-classic` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-typora-like` | `0.2.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-whitey` | `0.2.0` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.2.2` |
| `paging-engine` | `@tidaltolabs/markdown-paging` | `0.2.2` |
| `paging-engine` | `@tidaltolabs/markdown-paging-echarts` | `0.2.2` |
| `paging-engine` | `@tidaltolabs/markdown-paging-mermaid` | `0.2.2` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.2.0` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.1.1` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.1.0` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.1.0` |
| `table-export` | `@tidaltolabs/table-export` | `0.1.0` |

> 注：以上合计 30 个公开 npm 包（`markdown-themes` 内含 1 个引擎包、1 个资产包与 15 个主题包）。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 | 备注 |
| --- | --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.1.0` | 已通过 PyPI OIDC 正式发布 `v0.1.0` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.1.0` | 已通过 PyPI OIDC 正式发布 `v0.1.0` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.1.0` | 已通过 PyPI OIDC 正式发布 `v0.1.0` |

## 四、跨仓依赖对齐说明

由 `pnpm run matrix` 自动检出的当前跨仓依赖：

| 消费包 | 目标包 | 声明版本 | 生态最新 | 状态与备注 |
| --- | --- | --- | --- | --- |
| `@tidaltolabs/markdown-paging-echarts` | `@tidaltolabs/markdown-echarts` | `0.5.0` | `0.5.3` | 精确锁定 `0.5.0`；宿主可通过 `pnpm.overrides` 统一提升 |
| `@tidaltolabs/markdown-block-styler` | `@tidaltolabs/markdown-echarts` | `^0.5.2` | `0.5.3` | `devDependencies` 兼容范围，可于下次发版对齐 |
