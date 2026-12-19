# 版本兼容矩阵

最后更新：2026-12-19

本文档记录 `markdown-kit` 当前锁定的各子仓库、公开 npm / PyPI 包清单及跨仓依赖对齐状态。自 `v0.6.0` 起，生态全部 14 个子仓实行严格锁步统一版本发布；`v0.8.1` 完成下游桌面端/服务端无头接入缺口收口（`markdown-themes/node` 支持自定义 `bundledRoot`、`markdown-document/node` 新增按次 `ResolveImagesOptions` 与修复 `remoteCache` 穿透、补齐 `DocumentThemeRegistry` 多 `fontPackRoots`/`readFontPackAsset`/`getFontPackStatus`/`readThemeFontAssets`/TTL 防 TOCTOU、`markdown-docx` 放宽 `DocxFontSource.license` 为可选、`markdown-echarts-py` 修复混合年份表头与空数据容器判定、`morphdoc-py` 收紧 `httpx>=0.27,<1.0`），全部 **15 个公开包（12 个 npm 包 + 3 个 PyPI 包）** 锁步对齐至 `0.8.1`。

## 一、子仓库演进基线（v0.8.1）

| 子仓库 | 层级 | 运行时 | 版本 | 说明 |
| --- | --- | --- | --- | --- |
| `markdown-echarts` | L0 | Node | `0.8.1` | 锁步对齐 `v0.8.1`（tag `5bd4e17`，文档校准 `6493758`） |
| `markdown-echarts-py` | L0 | Python | `0.8.1` | `is_all_zero_option` 支持 `sourceHeader`、`dimensions`、严格递增混合年份表头与 `has_data_container`；兼容单对象 `series` 指纹（tag `2467b4f`，`main` 补齐 `graph` `nodes` 别名与元数据/文档校准 `6420f41`） |
| `markdown-mermaid-py` | L0 | Python | `0.8.1` | 锁步对齐 `v0.8.1`（tag `da7e12c`，文档/元数据校准 `99f4668`） |
| `morphdoc-py` | L0 | Python | `0.8.1` | 收紧 `httpx>=0.27,<1.0` 主版本上界；锁步对齐 `v0.8.1`（tag `44a09ec`，文档/元数据校准 `dd6102b`） |
| `markdown-mermaid` | L0 | Node | `0.8.1` | 锁步对齐 `v0.8.1`（tag `cdfe21a`，文档校准 `6e6b2b1`） |
| `table-export` | L0 | Node | `0.8.1` | 锁步对齐 `v0.8.1`（tag `f20a5a8`，文档校准 `74d331d`） |
| `markdown-themes` | L0 | Node | `0.8.1` | `loadBuiltinThemes` 新增可选 `bundledRoot`（跳过 `_` 前缀与自定义目录无 `theme.json` 子目录），全仓 100% 覆盖率（tag `3b0d733`，文档校准 `018a932`） |
| `markdown-stream` | L0 | Node | `0.8.1` | 锁步对齐 `v0.8.1`（tag `8272044`，文档校准 `af02a94`） |
| `markdown-font-pack` | L0 | Node | `0.8.1` | 锁步对齐 `v0.8.1`（tag `07baeca`，文档校准 `4b82ec7`） |
| `markdown-block-styler` | L1 | Node | `0.8.1` | 对齐 L0 `0.8.1`（tag `eaffc0d`，文档校准 `9c60656`） |
| `paging-engine` | L1 | Node | `0.8.1` | 对齐 L0 `0.8.1`（tag `4e678d1`，文档校准 `b7beb8b`） |
| `paging-pdf` | L2 | Node | `0.8.1` | 对齐 L1 `0.8.1`（tag `76888f1`，文档校准 `ac08c18`） |
| `markdown-document` | L2 | Node | `0.8.1` | `createSafeImageResolver` 支持按次 `localRoot`/`allowUnrestrictedLocalFiles`/`localLoader`、修复 `remoteCache` 传 `signal` 穿透、`allowProxyBenchmarkRange`；`DocumentThemeRegistry` 支持 `bundledRoot`、多 `fontPackRoots`、TTL `epoch` 保护、`allowedAssetExtensions` 真实路径二次校验、`readFontPackAsset`/`getFontPackStatus`/`readThemeFontAssets`（tag `29a257a`，文档校准 `273d337`） |
| `markdown-docx` | L2 | Node | `0.8.1` | `DocxFontSource.license` 放宽为可选 `string \| undefined` 与 `ResolvedThemeFontAsset` 对齐；对齐 L0/L1/L2 `0.8.1`（tag `74b29da`，文档校准 `a34c49c`） |

## 二、公开 npm 包清单（共 12 个）

| 所属仓库 | 包名 | 当前版本 |
| --- | --- | --- |
| `markdown-echarts` | `@tidaltolabs/markdown-echarts` | `0.8.1` |
| `markdown-mermaid` | `@tidaltolabs/markdown-mermaid` | `0.8.1` |
| `markdown-themes` | `@tidaltolabs/markdown-themes` | `0.8.1` |
| `markdown-themes` | `@tidaltolabs/markdown-theme-assets` | `0.8.1` |
| `markdown-stream` | `@tidaltolabs/markdown-stream` | `0.8.1` |
| `markdown-font-pack` | `@tidaltolabs/markdown-font-pack` | `0.8.1` |
| `table-export` | `@tidaltolabs/table-export` | `0.8.1` |
| `markdown-block-styler` | `@tidaltolabs/markdown-block-styler` | `0.8.1` |
| `paging-engine` | `@tidaltolabs/paging-engine` | `0.8.1` |
| `paging-pdf` | `@tidaltolabs/paging-pdf` | `0.8.1` |
| `markdown-document` | `@tidaltolabs/markdown-document` | `0.8.1` |
| `markdown-docx` | `@tidaltolabs/markdown-docx` | `0.8.1` |

> 说明：自 `v0.7.0` 起新增 `@tidaltolabs/markdown-themes`（整合原 `markdown-themes-engine` 与 15 套主题包），原 `markdown-paging` / `markdown-paging-echarts` / `markdown-paging-mermaid` 收口并入 `@tidaltolabs/paging-engine` 子路径。自 `v0.8.0` 起，`@tidaltolabs/markdown-echarts/browser` 为零顶层副作用，直接调用 `defaultEChartsEngine.init()` 须先 `await ensureSeriesRegistered(option)` 或引入 `@tidaltolabs/markdown-echarts/register-all`。

## 三、公开 PyPI 包清单（共 3 个）

| 所属仓库 | PyPI 分发名 | Import 命名空间 | 当前版本 |
| --- | --- | --- | --- |
| `markdown-echarts-py` | `tidaltolabs-markdown-echarts` | `tidaltolabs.markdown_echarts` | `0.8.1` |
| `markdown-mermaid-py` | `tidaltolabs-markdown-mermaid` | `tidaltolabs.markdown_mermaid` | `0.8.1` |
| `morphdoc-py` | `tidaltolabs-morphdoc` | `tidaltolabs.morphdoc` | `0.8.1` |

## 四、跨仓依赖对齐说明

经 `pnpm run matrix:lockstep`（`node scripts/version-matrix.mjs --strict --lockstep`）核验，全部 **15 个公开包**统一锁定为 `0.8.1`，且不存在任何 L0→L2 反向兼容例外或跨仓版本漂移。
