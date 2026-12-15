# 生态架构说明

本文档描述 `markdown-kit` 所聚合的 14 个公用组件仓库（11 个 Node.js npm 仓共 30 个公开包 + 3 个 Python PyPI 仓）的层次划分、公开契约边界、锁步发版规则以及与下游宿主的协作模式。

## 一、分层结构

| 层级 | 定位 | 包含仓库 | 依赖约束 |
| --- | --- | --- | --- |
| **L0 · 基础能力（Node）** | 不依赖其他上游 `@tidaltolabs/*` 核心的原子前端能力 | `markdown-echarts`、`markdown-mermaid`、`markdown-themes`、`markdown-stream`、`markdown-font-pack`、`table-export` | 仅依赖各自第三方基础库；`markdown-font-pack` 对 `markdown-docx` 的可选 `peerDependencies` 保持 `>=0.1.0` 避免反向锁死 |
| **L0 · 基础能力（Python）** | 面向 AI Agent 与服务端的 Markdown 校验、工具包及客户端 SDK | `markdown-echarts-py`、`markdown-mermaid-py`、`morphdoc-py` | `markdown-echarts-py` 依赖 `PyYAML`；`markdown-mermaid-py` 零第三方依赖；`morphdoc-py` 仅依赖 `httpx>=0.27` |
| **L1 · 编排与扩展** | 整合 L0 能力或提供文档块注册与分页编排 | `markdown-block-styler`、`paging-engine` | `paging-engine` 消费 `markdown-echarts`；`markdown-block-styler` 仅在开发测试夹具引用 `markdown-echarts` |
| **L2 · 导出驱动与文档核心** | 基于分页与排版核心输出最终交付文档 | `paging-pdf`、`markdown-document`、`markdown-docx` | `markdown-document` 整合 L0/L1 基础包；`markdown-docx` 消费 `markdown-document` 与 `paging-engine` |

> **全生态锁步发布策略（自 `v0.6.0` 起）**：全 14 仓对齐 Spring Boot 风格统一版本号，每次版本发布（如 `0.6.0`）按 `L0 -> L1 -> L2` 拓扑同步升版并推送 Tag，下游服务（如 `morphdoc-server`）同步锁定同一基线版本。

## 二、模块职责与跨语言同源契约

```mermaid
flowchart LR
    subgraph Parsing["解析与流式层"]
        Stream["markdown-stream"]
        Styler["markdown-block-styler"]
    end

    subgraph Visual["主题与图表层"]
        Themes["markdown-themes"]
        ECharts["markdown-echarts (npm)"]
        EChartsPy["markdown-echarts-py (PyPI)"]
        MermaidPy["markdown-mermaid-py (PyPI)"]
    end

    subgraph Layout["分页与导出层"]
        Paging["paging-engine"]
        Pdf["paging-pdf"]
    end

    ECharts -. "v1 围栏与安全策略同源" .- EChartsPy
    ECharts --> Paging
    Themes -. "解析后样式传入" .-> Paging
    Paging -. "浏览器会话内打印" .-> Pdf
```

1. **`markdown-stream`**：面向 AI 对话与实时渲染场景，负责流式分块、稳定节点复用、防闪烁修补以及通用围栏扩展。
2. **`markdown-block-styler`**：提供 `markdown-it` 声明式块级渲染注册表，规范自定义围栏的声明、校验与安全属性白名单。
3. **`markdown-echarts`**：负责前端 ECharts YAML 围栏解析、主题统计派生与浏览器 SVG/PNG 渲染，无宿主绑定。
4. **`markdown-echarts-py`**：产出 PyPI 包 `tidaltolabs-markdown-echarts`（PEP 420 命名空间 `tidaltolabs.markdown_echarts`），与 `markdown-echarts` 保持 `version: 1` 围栏协议、29 项顶层白名单与 17 种系列语义校验同源，并提供双语（`zh`/`en`）AI Tool Schema 与自愈提示。
5. **`markdown-mermaid-py`**：产出 PyPI 包 `tidaltolabs-markdown-mermaid`（PEP 420 命名空间 `tidaltolabs.markdown_mermaid`），零第三方运行依赖，提供 Mermaid 8 图型识别、安全策略拦截、幂等中文/括号引号保护及双语 AI Tool Schema。
6. **`markdown-themes`**：包含 `@tidaltolabs/markdown-themes-engine`、公共资产包 `@tidaltolabs/markdown-theme-assets` 与 15 套标准主题包，通过版本化 `theme.json` 对外暴露样式与版式建议。
7. **`paging-engine`**：包含浏览器分页核心 `@tidaltolabs/paging-engine`、Markdown 适配器 `@tidaltolabs/markdown-paging`、以及可选媒体扩展 `@tidaltolabs/markdown-paging-mermaid` 与 `@tidaltolabs/markdown-paging-echarts`。
8. **`paging-pdf`**：包含 `@tidaltolabs/paging-pdf`，将已分页就绪的浏览器页面桥接到 Playwright Chromium 或 Electron `printToPDF`。

## 三、总仓与下游宿主关系

- **设计约束**：所有公用仓库的依赖图中均不得出现具体产品宿主（如 `MorphDoc` 或业务后端）。
- **版本消费**：前端宿主通过 `package.json` + `pnpm-lock.yaml` 消费 `@tidaltolabs/*` npm 包；Python AI/后端宿主通过 `pyproject.toml` / `requirements.txt` 消费 `tidaltolabs-*` PyPI 包，均不挂载源码 submodule。
- **总仓价值**：`markdown-kit` 将分散在 14 个独立仓库中的源码拉取、状态巡检、Node/Python 多运行时回归、全仓锁步发版与版本漂移检查集中在一处，保证跨端生态演进的可控性与协议同源性。
