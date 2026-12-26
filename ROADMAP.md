---
title: TidaltoLabs markdown-kit 演进路线图
type: roadmap
status: active
updated: 2026-12-23
---

# TidaltoLabs markdown-kit 演进路线图

本文件记录 `TidaltoLabs/markdown-kit` 全生态（15 个子仓 / 16 个公开包）的版本演进历程与锁步治理状态。

## 一、版本线与里程碑总表

| 版本基线 | 定位与核心成果 | 公开包状态 | 当前状态 |
| --- | --- | --- | --- |
| **`v0.1.0 ~ v0.5.x`** | 初始拆仓与跨语言同源奠基：完成 `markdown-echarts`（双端 v1 契约）、`markdown-mermaid-py`、`markdown-stream`、`markdown-block-styler`、`markdown-themes`、`paging-engine` 与 `paging-pdf` 独立化 | npm + PyPI 分仓独立版本 | ✅ 历史基线 |
| **`v0.6.0`** | **全仓严格锁步治理建立**：收编 `markdown-mermaid`、`table-export`、`morphdoc-py`、`markdown-font-pack`、`markdown-document`、`markdown-docx`；启用 14 仓严格锁步发版与 `matrix:lockstep` 门禁 | 14 仓锁步 `0.6.0` | ✅ 已发布 |
| **`v0.7.0 ~ v0.7.4`** | **单包收敛与安全/渲染加固**：主题 16 归 1（`@tidaltolabs/markdown-themes` + `markdown-theme-assets`），分页 4 归 1 + PDF 驱动收口（`@tidaltolabs/paging-engine`）；修复 CSS 作用域、XSS 协议白名单、`.md-bs-callout` `(0,2,1)`；内收 `TableChartPolicy`、`stripMarkdown`、`computeNoWrapColumns` 与 `morphdoc-py` 预设 | 15 包（12 npm + 3 PyPI）锁步 `0.7.4` | ✅ 已发布 |
| **`v0.8.0`** | **跨端能力内收与零顶层副作用**：`markdown-echarts` `./browser` 零顶层副作用并新增 `./studio` / `./register-all`；`markdown-mermaid` 新增 `./studio`；`markdown-document` 新增 `./front-matter` / `./source`；`markdown-font-pack` 导出 `./inspector`；`morphdoc-server` 同步升版 `0.8.0` | 15 包锁步 `0.8.0` + `morphdoc-server@0.8.0` | ✅ 已发布 |
| **`v0.8.1`** | **桌面端/服务端无头接入闭环**：`markdown-document/node` 按次图片解析上下文与 `DocumentThemeRegistry` 全套字体/TTL 防 TOCTOU、`markdown-themes/node` 自定义 `bundledRoot`、`markdown-docx` `license` 可选、`markdown-echarts-py` 混合年份表头判定、`morphdoc-py` `httpx>=0.27,<1.0` | 15 包锁步 `0.8.1` + `morphdoc-server@0.8.1` | ✅ 已发布 |
| **`v0.8.2`** | **Mermaid YAML frontmatter 全链路修复与 `/studio` 零 `zod`**：`markdown-mermaid`、`markdown-mermaid-py`、`markdown-document` 统一支持闭合 YAML frontmatter（保留透传、拦截 block/flow `securityLevel`、拒绝孤立 `---` 与双 frontmatter）；`markdown-echarts` 抽离零 `zod` `core-metadata.ts`；Mermaid v1 黄金契约扩充至 23/23 | 15 包锁步 `0.8.2` + `morphdoc-server@0.8.2`（npm + 双架构 GHCR） | ✅ 已发布 |
| **`v0.9.0`** | **安全 HTML 双向混合解析与 DOCX 分级混合路由**：收编第 15 个 L0 子仓 `markdown-html` 并新增 `./docx` 路由准备与缩进 HTML 图片提取修复；`markdown-document` 默认 `rawHtml: "safe"` 并发分桶隔离与 5 道深度门禁；`markdown-docx` 实现方案 C（`htmlMode` 三模式、随机化防伪造快照围栏、Class A/B/C 分级路由与 5 道真实 Pandoc 3.9.0.2 OOXML 门禁）；`markdown-echarts-py` 适配 `types-PyYAML` 返回类型注解 | 16 包（13 npm + 3 PyPI）锁步 `0.9.0` | ✅ 已发布 |
| **`v0.9.1`** | **CJK 强调定界符修复、HTML 卡片分页加固与脱敏诊断**：`markdown-html` / `markdown-stream` 新增 O(n) 零 `\u200B` `cjkEmphasisPlugin` 与 `remend` 单星号闭合修复；`summarizeHtmlDiagnostics` 与全链路诊断脱敏；修复 Paged.js `break-inside: avoid` 与 `details > summary` 4 选择器兼容；`markdown-kit` 新增 `html-cjk-security-v1` 共享黄金契约；`morphdoc-server` 同步升级暴露脱敏诊断字段与响应头 | 16 包（13 npm + 3 PyPI）锁步 `0.9.1` | ✅ 已发布 |
| **`v0.9.2`** | **消除 `html_block` 之外的二次 `renderInline` 渲染**：`markdown-html` 新增零注入 `html_block` 源码区间隔离（`renderMarkdownTrackingHtmlBlocks` + `parse5` `sourceCodeLocationInfo`），修复反斜杠转义与 `breaks: true` 多行 `$` 公式被二次加粗/重复 `<br><br>`，支持块内反转义并保护容器边界换行；`markdown-document` 统一复用 `renderMarkdownWithHtml`；`html-cjk-security-v1` 黄金契约扩至 17 条 | 16 包（13 npm + 3 PyPI）锁步 `0.9.2` | ✅ 已发布 |
| **`v0.10.x` / `v1.0.0`** | 后续推进 `MorphDoc` 纯 npm 切换，按宿主实测反馈持续打磨并评估 `1.0.0` 稳定线 | 规划中 | ⏳ 规划中 |

## 二、关联文档与协作规范

- [生态架构说明](docs/ARCHITECTURE.md)
- [版本兼容矩阵](docs/COMPATIBILITY.md)
- [更新日志](CHANGELOG.md)
- [协作规约](AGENTS.md)
