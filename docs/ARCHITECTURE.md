# 生态架构说明

本文档描述 `markdown-kit` 所聚合的 15 个公用组件仓库（12 个 Node.js npm 仓共 **13 个公开包** + 3 个 Python PyPI 仓共 **3 个公开包**，合计 **16 个公开包**）的层次划分、公开契约边界、锁步发版规则以及与下游宿主的协作模式。

## 一、分层结构（`L0 -> L1 -> L2`）

| 层级 | 定位 | 包含仓库 | 依赖约束 |
| --- | --- | --- | --- |
| **L0 · 基础能力（Node）** | 不依赖其他上游 `@tidaltolabs/*` 核心的原子前端/通用能力 | `markdown-echarts`、`markdown-mermaid`、`markdown-themes`（含 `markdown-theme-assets`）、`markdown-stream`、`markdown-font-pack`、`markdown-html`、`table-export` | L0 之间零 `@tidaltolabs/*` 运行依赖；`markdown-font-pack` 与 `markdown-html` 保持宿主无关 |
| **L0 · 基础能力（Python）** | 面向 AI Agent 与服务端的 Markdown 校验、工具包及客户端 SDK | `markdown-echarts-py`、`markdown-mermaid-py`、`morphdoc-py` | `markdown-echarts-py` 依赖 `PyYAML`；`markdown-mermaid-py` 零第三方依赖；`morphdoc-py` 仅依赖 `httpx>=0.27,<1.0` |
| **L1 · 编排与扩展** | 整合 L0 能力或提供文档块注册与分页编排 | `markdown-block-styler`、`paging-engine` | `paging-engine` 消费 `markdown-echarts` 与 `markdown-mermaid`；`markdown-block-styler` 仅在开发测试夹具引用 `markdown-echarts` |
| **L2 · 导出驱动与文档核心** | 基于分页与排版核心输出最终交付文档 | `paging-pdf`、`markdown-document`、`markdown-docx` | `paging-pdf` 为 `@tidaltolabs/paging-engine/pdf` 薄兼容桥接；`markdown-document` 整合 L0/L1 基础包（含 `markdown-html`）；`markdown-docx` 消费 `markdown-document`、`markdown-html` 与可选 `paging-engine` peer |

> **全生态锁步发布策略（自 `v0.6.0` 起）**：全 15 仓对齐统一版本号，每次版本发布（当前封板基线 **`0.9.0`**）按 `L0 -> L1 -> L2` 拓扑同步升版并推送 Tag；官方无头服务 `TidaltoLabs/morphdoc-server` 当前位于 `v0.8.2`，待后续同步升版至 `v0.9.0` 并暴露 `htmlMode`。

## 二、模块职责与跨语言同源契约

```mermaid
flowchart LR
    subgraph Parsing["解析、流式与源码层"]
        Stream["markdown-stream (./chat)"]
        Html["markdown-html (./css / ./assets)"]
        Styler["markdown-block-styler"]
        TableExport["table-export"]
    end

    subgraph Visual["主题、字体与图表层"]
        Themes["markdown-themes + assets"]
        FontPack["markdown-font-pack (./inspector)"]
        ECharts["markdown-echarts (npm)"]
        EChartsPy["markdown-echarts-py (PyPI)"]
        Mermaid["markdown-mermaid (npm)"]
        MermaidPy["markdown-mermaid-py (PyPI)"]
        MorphdocPy["morphdoc-py (PyPI SDK)"]
    end

    subgraph Layout["分页与文档交付层"]
        Paging["paging-engine (含 /markdown /echarts /mermaid /pdf)"]
        Pdf["paging-pdf (薄兼容桥接)"]
        Doc["markdown-document (8 子路径含 /node /front-matter /source)"]
        Docx["markdown-docx (Pandoc / OOXML)"]
    end

    ECharts -. "v1 围栏与安全策略同源" .- EChartsPy
    Mermaid -. "v1 安全规则同源" .- MermaidPy
    ECharts --> Paging
    Mermaid --> Paging
    Themes --> Doc
    FontPack --> Doc
    FontPack --> Docx
    Styler --> Doc
    Paging --> Doc
    Paging --> Pdf
    Doc --> Docx
    MorphdocPy -. "HTTP API 对接" .-> Doc
```

1. **`markdown-stream`**：框架无关流式分块、`./chat` 单趟缓存解析、`computeNoWrapColumns` 窄表保护与协议白名单 XSS 防护。
2. **`markdown-block-styler`**：`markdown-it` 声明式块级渲染注册表，增强标题/表格/Callout/自定义围栏（`.md-bs-callout` 具备 `(0,2,1)` 优先级）。
3. **`markdown-echarts`**：ECharts YAML 围栏解析、主题统计派生、36 套按需官方主题、`./studio` 与零顶层副作用 `./browser`（另有 `./register-all`）。
4. **`markdown-echarts-py`**：PyPI 包 `tidaltolabs-markdown-echarts`（PEP 420），与 `markdown-echarts` 同源，`TableChartPolicy` 与 `is_all_zero_option`（支持混合年份表头及 `graph` `nodes`/`links`/`edges`）。
5. **`markdown-mermaid`**：Mermaid 安全沙箱、ELK 懒加载、`./studio` 与 Vite 静态打包入口 `./loader` / `./loader-elk`。
6. **`markdown-mermaid-py`**：PyPI 包 `tidaltolabs-markdown-mermaid`（PEP 420），零第三方运行依赖，提供安全策略拦截与引号保护。
7. **`morphdoc-py`**：PyPI 包 `tidaltolabs-morphdoc`（PEP 420），仅依赖 `httpx>=0.27,<1.0`，提供 `morphdoc-server` 异步 SDK 与 `strip_loopback_assets`。
8. **`markdown-themes`**：自 `v0.7.0` 起收敛为统一单包 `@tidaltolabs/markdown-themes`（15 套内置主题 `./themes/<id>`、零 `zod` `./styles`、`./browser`、`./node`、`./markdown-it`）及共享资产包 `@tidaltolabs/markdown-theme-assets`。
9. **`markdown-font-pack`**：受校验离线字体包协议（WOFF2 + TrueType / SHA-256）、`./inspector` SFNT 检查器与 `./builder` 打包工具。
10. **`markdown-html`**：安全同构 Markdown 内嵌 HTML 解析、围栏保护、8 类双向混合嵌套预处理、无 Shadow DOM AST Scoped CSS 编译与 `./docx` 分级路由准备库（`.`、`./css`、`./assets`、`./docx`、`./styles.css`）。
11. **`table-export`**：零运行时依赖 CSV/XLSX 表格导出库，支持 `stripMarkdown` 与空表保护。
12. **`paging-engine`**：自 `v0.7.0` 起收敛为单包 `@tidaltolabs/paging-engine`（`.`、`./content-blocks`、`./markdown`、`./mermaid`、`./echarts`、`./pdf`、`/playwright`、`/electron`）。
13. **`paging-pdf`**：`@tidaltolabs/paging-engine/pdf` 的薄兼容桥接包，保持既有依赖导入零破坏。
14. **`markdown-document`**：L2 核心文档组装引擎，暴露 8 个子路径（`.`、`./config`、`./semantic`、`./renderer`、`./browser`、`./node`、`./front-matter`、`./source`）。
15. **`markdown-docx`**：高保真 DOCX 转换引擎（`./config`、`./theme`、`./engine`、`./browser` 与 Pandoc 3.9.0.2 Lua Filter）。

## 三、总仓与下游宿主关系

- **设计约束**：所有公用仓库的依赖图中均不得出现具体产品宿主（如 `MorphDoc` 或业务后端）。
- **版本消费**：前端宿主通过 `package.json` + `pnpm-lock.yaml` 消费 `@tidaltolabs/*` npm 包；Python AI/后端宿主通过 `pyproject.toml` / `requirements.txt` 消费 `tidaltolabs-*` PyPI 包，均不挂载源码 submodule。
- **总仓价值**：`markdown-kit` 将分散在 15 个独立仓库中的源码拉取、状态巡检、Node/Python 多运行时回归、全仓锁步发版与版本漂移检查集中在一处，保证跨端生态演进的可控性与协议同源性。
