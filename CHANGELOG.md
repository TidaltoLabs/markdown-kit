# 更新日志（CHANGELOG）

本文件记录 `TidaltoLabs/markdown-kit` 总仓的重要演进节点，格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 与语义化版本规范。

> 说明：总仓采用「只聚合、不合并」治理范式，各子仓库独立的完整变更记录见对应 `repos/*/CHANGELOG.md`；官方无头服务 `TidaltoLabs/morphdoc-server` 与本总仓主次版本保持同步对齐。

## [0.9.2] - 2026-12-26

### 修复（全 15 仓 / 16 公开包锁步发布）
- **`markdown-html`**：新增 `html_block` 源码偏移区间追踪（`renderMarkdownTrackingHtmlBlocks`）与可选 `inlineMarkdownRanges` + `parse5` `sourceCodeLocationInfo` 校验，彻底消除 `renderMarkdownWithHtml` 对 `markdown-it` 已渲染段落的二次 `renderInline`（修复反斜杠转义 `\*\*` / `\*` / `\[...](...)` / `\`` 及 `breaks: true` 下多行 `$` 公式被二次加粗或产生重复 `<br><br>`）；零 HTML 私有属性注入防伪造；放宽原生 `html_block` 文本反转义（`rendered !== node.value`）并新增 `renderInlinePreservingEdgeNewlines` 保护容器边界换行。
- **`markdown-document`**：`renderMarkdown` 统一复用 `renderMarkdownWithHtml`，消除重复的 `preprocessMixedHtmlMarkdown` + `sanitizeHtmlFragment` 二次渲染路径，并补充反转义与 `<details><summary>` 混合回归单测（9 文件 / 65 条全绿）。
- **共享黄金契约**：`fixtures/html-cjk-security-v1/cases.json` 与 `scripts/contract-check.mjs` 增补 4 条转义/多行公式负例并支持 `breaks` 与 `expectedRawContains`（全套 **19 + 23 + 17** 条用例全部一致）。
- **`markdown-themes`**：15 套内置 `theme.json` 及生成 ESM 主题模块同步升至 `0.9.2`。
- **全生态锁步**：全部 15 个子仓 / 16 个公开包（13 npm + 3 PyPI）统一锁步发布至 `0.9.2`，同步对齐 `morphdoc-server@0.9.2`。

## [0.9.1] - 2026-12-26

### 新增与修复（全 15 仓 / 16 公开包锁步发布）
- **`markdown-html`**：新增 `cjkEmphasisPlugin`（`markdownItCjkEmphasis`）、`isCjkEmphasisPunctuation` 与策略开关 `fixCjkEmphasis`（默认 `true`），零 `\u200B`、严格 O(n) 线性复杂度（按 `StateInline` 缓存 `$` / `<` 探测与区间），修复 CommonMark §6.2 下中文全角标点紧接圈码/数字/汉字/括号导致强调失效并严格豁免围栏代码、行内反引号、显式 `html preview`、HTML 属性、数学公式与裸 URL；新增 `summarizeHtmlDiagnostics` 脱敏汇总器，全量安全诊断不再回显敏感原文并补禁 `-moz-element` / `image` / `-webkit-cross-fade`；修复 `styles.css` 中 Paged.js 打印防截断为 `break-inside: avoid; page-break-inside: avoid;`，并拆写 `details > summary` 4 选择器规避 `pagedjs@0.4.3` 的 `split(",")` 解析崩溃。
- **`markdown-stream`**：新增零运行时依赖同源 `cjkEmphasisPlugin` 与 `isCjkEmphasisPunctuation`；修复 `remendStreamingMarkdown` 流式末尾 `**建议关注：*` 多补成 `***` 的闪烁边界；保持逐文件 100% 覆盖率。
- **`markdown-document`**：`RenderedMarkdownDocument` 新增可选 `htmlDiagnosticsSummary` 并再导出 `cjkEmphasisPlugin` / `markdownItCjkEmphasis` / `summarizeHtmlDiagnostics`；同步 `SHARED_HTML_BASE_CSS` 与 `markdownPagedBaseStyles`（`preview-html` / `pdf` 双目标生效防跨页与 `details > summary` 4 选择器修复）。
- **共享黄金契约**：新增 `fixtures/html-cjk-security-v1/cases.json`（13 条用例）并扩展 `scripts/contract-check.mjs` 支持 `--suite html-cjk`（纳入默认 `--suite all`）。
- **全生态锁步**：全部 15 个子仓 / 16 个公开包（13 npm + 3 PyPI）统一锁步发布至 `0.9.1`，同步对齐 `morphdoc-server@0.9.1`。

## [0.9.0] - 2026-12-23

### 新增与变更（全 15 仓 / 16 公开包锁步发布）
- **`markdown-html`**：新增 `./docx` 子路径（`DocxHtmlMode`、`DOCX_HTML_SNAPSHOT_FENCE_LANG` 与 `prepareMarkdownForDocxHtml`），支持按请求随机化 `snapshotFenceLang` 防止用户伪造快照围栏；修复 `extractHtmlImageSourcesFromMarkdown` 对 4 空格/Tab 缩进 HTML `<table>`/`<picture>`/`<details>` 内嵌图片的漏提取缺陷；徽章图片补充 `max-height: 36px` 约束。
- **`markdown-document`**：深度接入 `@tidaltolabs/markdown-html@0.9.0`，`renderMarkdown` 默认切换为 `rawHtml: "safe"` 并支持 `htmlPolicy`、`detailsMode` 与可选 `htmlDiagnostics`；`MarkdownIt` 实例缓存按 `rawHtml` 分桶隔离，内联 HTML 使用独立 `inlineEnv` 防止重复触发脚注；导出 `DOCUMENT_HTML_SANITIZE_EXTENSION` 与同步 `SHARED_HTML_BASE_CSS`；`extractFirstHeading` / `extractMarkdownImageSources` 接管 HTML 清洗与缩进图片提取；新增 `tests/html-integration.test.ts` 与 `tests/deep-html-gate.test.ts`（含 15+ XSS/CSS 混淆红队、SSRF 与 40 路并发隔离门禁）。
- **`markdown-docx`**：实现方案 C 分级混合 HTML→DOCX 路由，在 `docxExportRequestSchema` 与 `PandocDocxConverter` 暴露 `htmlMode`（`"auto" | "snapshot" | "raw-text"`，默认 `"auto"`）；`DocxMediaKind` 与浏览器采集/Lua Filter 扩展 `"html"` 300 DPI 快照类型，快照后代严格排除出分页与表格几何采集（含 `collectPagedDocxTableGeometries`）；按请求随机化 `MD_DOCX_HTML_SNAPSHOT_CLASS` 防伪造围栏注入；Class B 语义 HTML 经 `pandoc.read(..., "html")` 与内联 HTML 栈递归转原生可编辑 Word 节点；新增 `tests/engine/html-routing-docx.test.ts` 与 `tests/engine/deep-docx-html-gate.test.ts`（5 道真实 Pandoc 3.9.0.2 OOXML 验收门禁）。
- **`markdown-echarts-py`**：适配新旧版本 `types-PyYAML` 的 `_StrictYamlLoader.compose_node` 返回类型注解（收紧为 `yaml.Node` 并补充 `node is None` 防御分支）。
- **`markdown-themes`**：15 套内置 `theme.json` 版本同步升至 `0.9.0`。
- **全生态锁步**：全部 15 个子仓 / 16 个公开包（13 npm + 3 PyPI）统一锁步发布至 `0.9.0`。

## [0.8.2] - 2026-12-19

### 修复（全 14 仓 / 15 公开包锁步发布）
- **`markdown-mermaid` & `markdown-mermaid-py`（P0/P1）**：新增并导出 `splitMermaidFrontmatter` / `hasUnsafeFrontmatterConfig`（Python 端同步 `_split_mermaid_frontmatter` / `_has_unsafe_frontmatter_config`），修复 `detectHeaderDiagramType`、`normalizeMermaidCode`、`detectMermaidDiagramType`、`validateMermaidSource`、`detectMermaidFlowchartDirection` 与 `rewriteFlowchartDirection`：合法闭合的官方 YAML frontmatter（`--- ... ---`）原样保留透传，仅对正文行执行图型识别、行数/子图配对、引号保护与方向改写；拒绝孤立未闭合 `---`、双段连续 frontmatter 及仅含 frontmatter 无正文；拦截 block 与 flow mapping 语法的 `securityLevel` 覆写。
- **`markdown-document`（P1）**：`browser/mermaid-adapter.ts` `resolveMermaidLayout` 与 `source/markdown-fences.ts` `detectMermaidSubtypeLabel` 同步跳过合法闭合 YAML frontmatter，避免带 `layout: elk` 的流程图误降级为 `dagre` 或摘要误标。
- **`markdown-echarts`（P2）**：新增零 `zod` 依赖的 `src/theme/core-metadata.ts`，抽离 `listCoreThemes` / `describeCoreEChartsThemes`，使 `./studio` 可达运行时依赖图彻底零 `zod`（逐文件 100% 覆盖率）。
- **跨语言黄金契约**：`fixtures/mermaid-v1/cases.json` 增补 7 条 frontmatter 契约用例（现 ECharts v1 **19/19** + Mermaid v1 **23/23** 双端全一致）。
- **`markdown-themes`**：15 套内置 `theme.json` 版本同步升至 `0.8.2`。

## [0.8.1] - 2026-12-19

### 变更与修复（全 14 仓 / 15 公开包锁步封板）
- **`markdown-document/node`**：
  - `createSafeImageResolver` 兼容旧 3 参 `AbortSignal`，新增按次 `{ signal, localRoot, allowUnrestrictedLocalFiles, localLoader }`，修复 `remoteCache` 传 `signal` 穿透并发中止问题，并支持 `allowProxyBenchmarkRange`；
  - `DocumentThemeRegistry` 支持自定义 `bundledRoot`、多目录 `fontPackRoots`（兼容 `fontPackRoot`）、`fontPackAppVersion`、`preferredPackIds`、`defaultAssetUrl`/`defaultFontPackUrl` 与 `cacheTtlMs`（带 `fingerprint` 与 `epoch` 防 TOCTOU），`allowedAssetExtensions` 真实路径二次校验；补齐 `readFontPackAsset(web|docx)`、`getFontPackStatus` 与串行防 OOM 的 `readThemeFontAssets`。
- **`markdown-themes`**：`loadBuiltinThemes` 新增可选 `bundledRoot`（跳过 `_` 前缀与无 `theme.json` 子目录），全仓 100% 覆盖率。
- **`markdown-docx`**：`DocxFontSource.license` 放宽为可选 `string | undefined`，与 `ResolvedThemeFontAsset` 无缝对齐。
- **`markdown-echarts-py`**：`is_all_zero_option` 支持 `sourceHeader`、`dimensions`、严格递增混合年份表头与 `has_data_container`；兼容单对象 `series` 指纹（`main` 随后补齐 `graph` `nodes` 别名键卫生修复）。
- **`morphdoc-py`**：依赖收紧为 `httpx>=0.27,<1.0` 主版本上界。
- **元数据与文档卫生（方案 A，不重发子仓版本）**：3 个 Python 包移除已弃用的 PEP 639 License classifier；全面清理总仓与 14 子仓活跃文档中的旧包名（`markdown-themes-engine`、`markdown-theme-*`、`markdown-paging*`），并补齐总仓 `CHANGELOG.md`、`ROADMAP.md` 与 `v0.8.1` 附注标签。

## [0.8.0] - 2026-12-18

### 生态内收与架构收口
- **`markdown-echarts`**：`./browser` 零顶层副作用，内部自动 `ensureSeriesRegistered`，新增 `./studio` 与 `./register-all` 子路径及按需官方主题分片。
- **`markdown-mermaid`**：新增 `./studio` 子路径，规范化 `MermaidDiagramType` 标准键名。
- **`markdown-document`**：新增 `./front-matter` 与 `./source` 子路径，统一内收 Front Matter、围栏扫描、滚动同步与 Studio 回写纯函数。
- **`markdown-font-pack`**：独立导出 `./inspector` SFNT 检查器子路径。
- **`morphdoc-server`**：同步升版 `v0.8.0` 并对齐 `markdown-kit@0.8.0`（随后同步跟进 `v0.8.1`）。

## [0.7.0 ~ 0.7.4] - 2026-12-17 ~ 2026-12-18

### 包收敛与安全加固
- **主题与分页单包收敛（`v0.7.0`）**：
  - 将原 `markdown-themes-engine` 与 15 套独立 `@tidaltolabs/markdown-theme-*` 包合并为单包 `@tidaltolabs/markdown-themes`（保留 `@tidaltolabs/markdown-theme-assets`），新增零 `zod` `./styles` 与 `./browser`；
  - 将原 4 个 `paging-engine` / `markdown-paging*` 包及 PDF 驱动收敛为单包 `@tidaltolabs/paging-engine`（`.` / `./content-blocks` / `./markdown` / `./echarts` / `./mermaid` / `./pdf`），`paging-pdf` 转为薄兼容桥接包。
- **`v0.7.1 ~ v0.7.4` 连续打磨**：
  - `markdown-themes` 统一 `#write`/`[data-theme]` 作用域消除污染、Preflight 单例化置顶；
  - `markdown-stream` 修复 `parseInlineTokens` 协议白名单 XSS 与括号平衡、单趟缓存 `./chat` 解析、`computeNoWrapColumns` 窄表保护；
  - `table-export` 支持 `stripMarkdown` 与空表保护；
  - `markdown-block-styler` 补齐 `.md-bs-callout` 选择器优先级 `(0,2,1)`；
  - `morphdoc-py` 下沉预设构造与 `build_render_payload()`、`markdown-echarts-py` 内收 `TableChartPolicy`。

## [0.6.0] - 2026-12

### 全仓锁步治理建立
- 确立全 14 仓 / 15 公开包（12 npm + 3 PyPI）严格锁步统一版本号纪律，按 `L0 -> L1 -> L2` 拓扑同步升版与发版，并引入 `pnpm run matrix:lockstep` 与 `pnpm run bump`。
- 收编 `markdown-mermaid`、`table-export`、`morphdoc-py`、`markdown-font-pack`、`markdown-document`、`markdown-docx` 等核心仓库形成完整文档引擎生态。

## [0.1.0 ~ 0.5.x] - 2026-12

### 初始拆分与奠基
- 从宿主工程拆出 `markdown-echarts`（含跨语言同源 `markdown-echarts-py`）、`markdown-mermaid-py`、`markdown-themes`、`markdown-stream`、`markdown-block-styler`、`paging-engine` 与 `paging-pdf`，建立 ECharts v1 / Mermaid v1 黄金契约测试体系。
