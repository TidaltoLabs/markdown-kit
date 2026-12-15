# 版本兼容矩阵

最后更新：2026-12-15

本文档记录 `markdown-kit` 当前锁定的各子仓库基线提交、对应标签、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态全部 14 个子仓（30 个 npm 包 + 3 个 PyPI 包）实行严格锁步统一版本发布，并与官方无头服务 `morphdoc-server@0.6.0` 同步对齐。

## 一、子仓库基线指针

| 子仓库 | 层级 | 运行时 | 锁定提交 | 标签 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `25e13c28ec22620d33c5e2373a6457718cc21d78` | `v0.6.0` | 新增单图几何测算、独立浏览器渲染原语与主题注册元数据，全生态锁步升版至 `0.6.0` |
| `markdown-echarts-py` | L0 | Python | `b862e9e29f55ecbf39bd60c805da6b7184a47972` | `v0.6.0` | Python ECharts 围栏校验、AI 图表工具与双语 i18n，锁步对齐 `0.6.0` |
| `markdown-mermaid-py` | L0 | Python | `3bed466a771c96e25cb8e45898266091e592542c` | `v0.6.0` | Python 零依赖 Mermaid 安全校验与引号保护，锁步对齐 `0.6.0` |
| `morphdoc-py` | L0 | Python | `70eaeb9cc074031a746063319bcfb7982480616a` | `v0.6.0` | 新增 Mermaid/ECharts 超分渲染与零浏览器校验客户端方法，锁步对齐 `0.6.0` |
| `markdown-mermaid` | L0 | Node | `00a0e258574c02da15e4fcf0841156af230d2fff` | `v0.6.0` | 新增单图几何、SVG 画框定界与预设元数据，安全扩展配置覆盖能力并升版至 `0.6.0` |
| `table-export` | L0 | Node | `5241e1a272c54b304c22bb1b63da164ff089876e` | `v0.6.0` | 零运行时依赖通用 CSV / OOXML XLSX 表格导出库，锁步对齐 `0.6.0` |
| `markdown-themes` | L0 | Node | `37cae0d83571a1ca59ce6af72f7dbff6c95bc1a9` | `v0.6.0` | 17 个主题与引擎/资产包全量锁步对齐 `0.6.0` |
| `markdown-stream` | L0 | Node | `445f2f961fb9d21130bef80c6b8dc78d93b490aa` | `v0.6.0` | 流式增量分块与富文本分段解析引擎，锁步对齐 `0.6.0` |
| `markdown-font-pack` | L0 | Node | `d2a71d06260b9d35069f5f6fada7599645dd6709` | `v0.6.0` | 宿主无关受校验字体包协议与打包 CLI，锁步对齐 `0.6.0` |
| `markdown-block-styler` | L1 | Node | `b0f9b1f724eada38763b75a282b4fa36946895c8` | `v0.6.0` | 声明式块级渲染注册表与自定义围栏插件，锁步对齐 `0.6.0` |
| `paging-engine` | L1 | Node | `4944b86e15f4da90052ecd2312758610e0c81e2e` | `v0.6.0` | 4 个分页核心与适配器包精确对齐 `markdown-echarts@0.6.0` 并锁步升版至 `0.6.0` |
| `paging-pdf` | L2 | Node | `97edf1ba12bcbc712e16c16d96edbc75fc6609be` | `v0.6.0` | Playwright / Electron PDF 导出驱动，锁步对齐 `0.6.0` |
| `markdown-document` | L2 | Node | `d382b0929298f29fdfc38617d370e71112088d03` | `v0.6.0` | 宿主无关文档核心与双模式运行时，对齐 L0/L1 `0.6.0` 依赖并锁步升版至 `0.6.0` |
| `markdown-docx` | L2 | Node | `ed22b78550b4291a35cd80037714cbb0935bfd1c` | `v0.6.0` | 宿主无关 DOCX 引擎对齐 L0/L1/L2 `0.6.0` 依赖并锁步升版至 `0.6.0` |

## 二、公开 npm 包清单（共 30 个，全部已启用并验证 OIDC Trusted Publishing）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.6.0` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.6.0` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-themes-engine` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-enterprise-red-simple` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-formal-feasibility` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-formal-regulation` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-formal-report` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-github` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-gov-red-letter` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-gov-red-standard` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-pixyll` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-red-briefing` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-slate` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-tender-blind` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-tender-business-blue` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-tender-classic` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-typora-like` | `0.6.0` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-whitey` | `0.6.0` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.6.0` |
| `paging-engine` | `@tidaltolabs/markdown-paging` | `0.6.0` |
| `paging-engine` | `@tidaltolabs/markdown-paging-echarts` | `0.6.0` |
| `paging-engine` | `@tidaltolabs/markdown-paging-mermaid` | `0.6.0` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.6.0` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.6.0` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.6.0` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.6.0` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.6.0` |
| `table-export` | `@tidaltolabs/table-export` | `0.6.0` |

> 注：以上合计 30 个公开 npm 包（`markdown-themes` 内含 1 个引擎包、1 个资产包与 15 个主题包）。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 | 备注 |
| --- | --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.6.0` | 已通过 PyPI OIDC 正式发布 `v0.6.0` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.6.0` | 已通过 PyPI OIDC 正式发布 `v0.6.0` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.6.0` | 已通过 PyPI OIDC 正式发布 `v0.6.0` |

## 四、跨仓依赖对齐说明

自 `v0.6.0` 起全面实行**全生态严格锁步统一版本纪律**：经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 33 个公开包统一为 `0.6.0` 且无跨仓依赖漂移：

- **常规跨仓依赖**：`markdown-block-styler`、`paging-engine`、`markdown-document` 与 `markdown-docx` 之间的直接依赖、对等依赖与开发测试依赖均已对齐 `0.6.0`（含精确锁定 `0.6.0` 与 `^0.6.0` 范围）。
- **拓扑反向兼容例外**：`markdown-font-pack`（L0）对 `@tidaltolabs/markdown-docx`（L2）声明的 `peerDependencies`（`>=0.1.0`）与 `devDependencies`（`0.1.0`）按设计保持向下/向后兼容，用于避免在 L0 阶段触发 L0→L2 反向发布死锁。
- **官方无头服务协同**：独立服务仓库 `TidaltoLabs/morphdoc-server` 已同步对齐至 `0.6.0`，并将全量 `@tidaltolabs/*` 运行时依赖锁定至 `0.6.0`。
