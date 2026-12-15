# 版本兼容矩阵

最后更新：2026-12-15

本文档记录 `markdown-kit` 当前锁定的各子仓库基线提交、对应标签、公开 npm / PyPI 包清单及跨仓依赖对齐状态。

## 一、子仓库基线指针

| 子仓库 | 层级 | 运行时 | 锁定提交 | 标签 / 描述 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `73975bf081b3da7dd503bdee64c91a330fecd350` | `v0.5.4` | 接入 npm OIDC 溯源发布并补齐自动 GitHub Release（基于 `v0.5.3` 自适应布局基线） |
| `markdown-echarts-py` | L0 | Python | `0e570d8af46f4b6307ba6e8f340cfddc9f23c8a8` | `v0.1.0` | Python ECharts 围栏校验、AI 图表工具与双语 i18n 基线 |
| `markdown-mermaid-py` | L0 | Python | `4183c8263b5f59174a1b6263c7fc601bd50afb0c` | `v0.1.0` | Python 零依赖 Mermaid 安全校验与引号保护基线 |
| `morphdoc-py` | L0 | Python | `588e349d83c47abfab8102b5d72779b82075d8c5` | `v0.1.1` | `morphdoc-server` 异步 Python SDK（新增 `strip_loopback_assets` 环回资产剥离） |
| `markdown-mermaid` | L0 | Node | `9ad9504fa2b5126f02994c5172be99fafd323213` | `v0.1.1` | 根入口 `"sideEffects": false` + 惰性默认实例，静态导入隔离于 `/loader` 与 `/loader-elk` |
| `table-export` | L0 | Node | `10a222d3e88f58f9104eb8910f3dab69fe24cc0d` | `v0.1.0` | 零运行时依赖通用 CSV / OOXML XLSX 表格导出库 |
| `markdown-themes` | L0 | Node | `51f8fd704f07d5e92f235edadf372c00d4aa405a` | `v0.2.1` | 17 个主题与引擎包（含 `markdown-theme-slate`）并启用 npm OIDC 拓扑发布 |
| `markdown-stream` | L0 | Node | `61de0562b1d77fa31997e9f5c9b6e8218bed9986` | `v0.2.0` | 新增 `parseRichStreamSegments()`、`DEFAULT_AGENT_*` 规则及 npm OIDC 发布 |
| `markdown-font-pack` | L0 | Node | `84b4d1b58409bea05dc5faa15ca5016d9e525eb4` | `v0.1.0` | 宿主无关受校验字体包协议、安全加载注册表与 CLI 打包 |
| `markdown-block-styler` | L1 | Node | `f3bdde7d6bd8def0f8ce4c16a1fb07c661bca723` | `v0.1.1` | 声明式块级渲染注册表与自定义围栏插件（npm OIDC 发布激活） |
| `paging-engine` | L1 | Node | `4745df4596f6424309c67d0e26ce1233d82bd98e` | `v0.2.3` | 4 个分页核心与适配器包全面启用 npm OIDC 拓扑发布 |
| `paging-pdf` | L2 | Node | `becb4b7698c860f9a955bfa3a7c30c8035ab03dc` | `v0.2.1` | Playwright / Electron PDF 导出驱动启用 npm OIDC 发布 |
| `markdown-document` | L2 | Node | `59d27780b6cfd65e002d1d940feea1a52afd38e4` | `v0.2.0` | 内化连续/分页双模式预览运行时与 KaTeX 0.19.1（npm OIDC 发布） |
| `markdown-docx` | L2 | Node | `66d80c8004331e959fe9c4626cc7b34e8feb9051` | `v0.1.1` | 宿主无关 DOCX 引擎对齐 `@tidaltolabs/markdown-document@^0.2.0`（npm OIDC 发布） |

## 二、公开 npm 包清单（共 30 个，全部已启用并验证 OIDC Trusted Publishing）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.5.4` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.2.0` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.1.1` |
| `markdown-themes` | `@tidaltolabs/markdown-themes-engine` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-enterprise-red-simple` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-formal-feasibility` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-formal-regulation` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-formal-report` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-github` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-gov-red-letter` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-gov-red-standard` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-pixyll` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-red-briefing` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-slate` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-tender-blind` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-tender-business-blue` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-tender-classic` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-typora-like` | `0.2.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-whitey` | `0.2.1` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.2.3` |
| `paging-engine` | `@tidaltolabs/markdown-paging` | `0.2.3` |
| `paging-engine` | `@tidaltolabs/markdown-paging-echarts` | `0.2.3` |
| `paging-engine` | `@tidaltolabs/markdown-paging-mermaid` | `0.2.3` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.2.1` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.2.0` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.1.1` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.1.0` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.1.1` |
| `table-export` | `@tidaltolabs/table-export` | `0.1.0` |

> 注：以上合计 30 个公开 npm 包（`markdown-themes` 内含 1 个引擎包、1 个资产包与 15 个主题包）。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 | 备注 |
| --- | --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.1.0` | 已通过 PyPI OIDC 正式发布 `v0.1.0` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.1.0` | 已通过 PyPI OIDC 正式发布 `v0.1.0` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.1.1` | 已通过 PyPI OIDC 正式发布 `v0.1.1` |

## 四、跨仓依赖对齐说明

由 `pnpm run matrix` 自动检出的当前跨仓依赖提示：

| 消费包 | 目标包 | 声明版本 | 生态最新 | 状态与备注 |
| --- | --- | --- | --- | --- |
| `@tidaltolabs/markdown-paging-echarts` | `@tidaltolabs/markdown-echarts` | `0.5.0` | `0.5.4` | 精确锁定 `0.5.0`；宿主可通过 `pnpm.overrides` 统一提升 |
| `@tidaltolabs/markdown-block-styler` | `@tidaltolabs/markdown-echarts` | `^0.5.2` | `0.5.4` | `devDependencies` 兼容范围 |
| `@tidaltolabs/markdown-font-pack` | `@tidaltolabs/markdown-docx` | `>=0.1.0` / `0.1.0` | `0.1.1` | `peerDependencies` 向下兼容 / `devDependencies` 测试依赖 |
