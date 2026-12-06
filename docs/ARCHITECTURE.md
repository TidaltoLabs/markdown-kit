# 生态架构说明

本文档描述 `markdown-kit` 所聚合的 8 个公用组件仓库（6 个前端 npm 仓 + 2 个 Python PyPI 仓）的层次划分、公开契约边界以及与下游宿主的协作模式。

## 一、分层结构

| 层级 | 定位 | 包含仓库 | 依赖约束 |
| --- | --- | --- | --- |
| **L0 · 基础能力（Node）** | 不依赖其他 `@tidaltolabs/*` 组件的原子前端能力 | `markdown-echarts`、`markdown-themes`、`markdown-stream` | 仅依赖各自第三方基础库（ECharts、markdown-it 等） |
| **L0 · 基础能力（Python）** | 面向 AI Agent 与服务端的 Markdown 安全校验与构造工具包 | `markdown-echarts-py`、`markdown-mermaid-py` | `markdown-echarts-py` 仅依赖 `PyYAML`；`markdown-mermaid-py` 零第三方运行依赖 |
| **L1 · 编排与扩展** | 整合 L0 能力或提供文档块注册与分页编排 | `markdown-block-styler`、`paging-engine` | `paging-engine` 消费 `markdown-echarts`；`markdown-block-styler` 仅在开发测试夹具引用 `markdown-echarts` |
| **L2 · 导出驱动** | 基于分页运行时输出最终交付文档 | `paging-pdf` | 运行期与宿主注入的 Playwright / Electron 驱动及分页页面交互 |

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
- **总仓价值**：`markdown-kit` 将分散在 8 个独立仓库中的源码拉取、状态巡检、Node/Python 多运行时回归与版本漂移检查集中在一处，保证跨端生态演进的可控性与协议同源性。
