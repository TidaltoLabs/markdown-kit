---
title: TidaltoLabs markdown-kit 演进路线图
type: roadmap
status: active
updated: 2026-12-19
---

# TidaltoLabs markdown-kit 演进路线图

本文件记录 `TidaltoLabs/markdown-kit` 全生态（14 个子仓 / 15 个公开包）的版本演进历程与锁步治理状态。

## 一、版本线与里程碑总表

| 版本基线 | 定位与核心成果 | 公开包状态 | 当前状态 |
| --- | --- | --- | --- |
| **`v0.1.0 ~ v0.5.x`** | 初始拆仓与跨语言同源奠基：完成 `markdown-echarts`（双端 v1 契约）、`markdown-mermaid-py`、`markdown-stream`、`markdown-block-styler`、`markdown-themes`、`paging-engine` 与 `paging-pdf` 独立化 | npm + PyPI 分仓独立版本 | ✅ 历史基线 |
| **`v0.6.0`** | **全仓严格锁步治理建立**：收编 `markdown-mermaid`、`table-export`、`morphdoc-py`、`markdown-font-pack`、`markdown-document`、`markdown-docx`；启用 14 仓严格锁步发版与 `matrix:lockstep` 门禁 | 14 仓锁步 `0.6.0` | ✅ 已发布 |
| **`v0.7.0 ~ v0.7.4`** | **单包收敛与安全/渲染加固**：主题 16 归 1（`@tidaltolabs/markdown-themes` + `markdown-theme-assets`），分页 4 归 1 + PDF 驱动收口（`@tidaltolabs/paging-engine`）；修复 CSS 作用域、XSS 协议白名单、`.md-bs-callout` `(0,2,1)`；内收 `TableChartPolicy`、`stripMarkdown`、`computeNoWrapColumns` 与 `morphdoc-py` 预设 | 15 包（12 npm + 3 PyPI）锁步 `0.7.4` | ✅ 已发布 |
| **`v0.8.0`** | **跨端能力内收与零顶层副作用**：`markdown-echarts` `./browser` 零顶层副作用并新增 `./studio` / `./register-all`；`markdown-mermaid` 新增 `./studio`；`markdown-document` 新增 `./front-matter` / `./source`；`markdown-font-pack` 导出 `./inspector`；`morphdoc-server` 同步升版 `0.8.0` | 15 包锁步 `0.8.0` + `morphdoc-server@0.8.0` | ✅ 已发布 |
| **`v0.8.1`** | **桌面端/服务端无头接入闭环**：`markdown-document/node` 按次图片解析上下文与 `DocumentThemeRegistry` 全套字体/TTL 防 TOCTOU、`markdown-themes/node` 自定义 `bundledRoot`、`markdown-docx` `license` 可选、`markdown-echarts-py` 混合年份表头判定、`morphdoc-py` `httpx>=0.27,<1.0` | 15 包锁步 `0.8.1` + `morphdoc-server@0.8.1` | ✅ 已发布 |
| **`v0.8.2`** | **Mermaid YAML frontmatter 全链路修复与 `/studio` 零 `zod`**：`markdown-mermaid`、`markdown-mermaid-py`、`markdown-document` 统一支持闭合 YAML frontmatter（保留透传、拦截 block/flow `securityLevel`、拒绝孤立 `---` 与双 frontmatter）；`markdown-echarts` 抽离零 `zod` `core-metadata.ts`；Mermaid v1 黄金契约扩充至 23/23 | 15 包锁步 `0.8.2` + `morphdoc-server@0.8.2`（npm + 双架构 GHCR） | ✅ 已发布 |
| **`v0.9.x` / `v1.0.0`** | 后续按宿主实测反馈持续做小补丁打磨，稳定后评估切入 `1.0.0` 正式长期稳定线 | 规划中 | ⏳ 规划中 |

## 二、关联文档与协作规范

- [生态架构说明](docs/ARCHITECTURE.md)
- [版本兼容矩阵](docs/COMPATIBILITY.md)
- [更新日志](CHANGELOG.md)
- [协作规约](AGENTS.md)
