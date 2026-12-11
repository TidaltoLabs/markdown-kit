# markdown-kit

TidaltoLabs Markdown 与文档引擎生态协同总仓。用于统一聚合、协同演进与联调全部 `@tidaltolabs/*`（npm）与 `tidaltolabs-*`（PyPI）公用 Markdown 组件仓库，避免与具体宿主应用（如 [MorphDoc](https://github.com/TidaltoLabs/MorphDoc) 或企业数据中台）耦合。

> 本仓库仅作为多仓聚合与协同入口（`private: true`），不合并各子仓库 Git 历史，也不直接发布包。各组件仓库继续保持独立 CI、版本标签与 npm / PyPI 发包节奏。

## 收编子仓库一览（共 14 个）

| 仓库 | 层级 | 运行时 | 路径 | 职责说明 |
| --- | --- | --- | --- | --- |
| [markdown-echarts](https://github.com/TidaltoLabs/markdown-echarts) | L0 | Node | `repos/markdown-echarts` | 安全可验证的 ECharts YAML 围栏与浏览器 SVG/PNG 渲染库 |
| [markdown-echarts-py](https://github.com/TidaltoLabs/markdown-echarts-py) | L0 | Python | `repos/markdown-echarts-py` | 安全可验证的 ECharts Markdown 围栏解析与 AI 图表工具包（PyPI: `tidaltolabs-markdown-echarts`） |
| [markdown-mermaid-py](https://github.com/TidaltoLabs/markdown-mermaid-py) | L0 | Python | `repos/markdown-mermaid-py` | 面向 AI 与 Markdown 的 Mermaid 安全校验与引号保护工具包（PyPI: `tidaltolabs-markdown-mermaid`） |
| [morphdoc-py](https://github.com/TidaltoLabs/morphdoc-py) | L0 | Python | `repos/morphdoc-py` | morphdoc-server 异步 Python SDK（PyPI: `tidaltolabs-morphdoc`） |
| [markdown-mermaid](https://github.com/TidaltoLabs/markdown-mermaid) | L0 | Node | `repos/markdown-mermaid` | Mermaid 安全沙箱校验、ELK 降级 Dagre 与串行渲染队列（npm: `@tidaltolabs/markdown-mermaid`） |
| [table-export](https://github.com/TidaltoLabs/table-export) | L0 | Node | `repos/table-export` | 零运行时依赖通用 CSV/XLSX 表格导出库（npm: `@tidaltolabs/table-export`） |
| [markdown-themes](https://github.com/TidaltoLabs/markdown-themes) | L0 | Node | `repos/markdown-themes` | Markdown 主题引擎、公共资产与 15 套独立主题包 |
| [markdown-stream](https://github.com/TidaltoLabs/markdown-stream) | L0 | Node | `repos/markdown-stream` | 框架无关的流式增量分块、防闪烁修补与自定义围栏渲染引擎 |
| [markdown-font-pack](https://github.com/TidaltoLabs/markdown-font-pack) | L0 | Node | `repos/markdown-font-pack` | 宿主无关的受校验字体包协议、安全加载注册表与离线打包工具 |
| [markdown-block-styler](https://github.com/TidaltoLabs/markdown-block-styler) | L1 | Node | `repos/markdown-block-styler` | markdown-it 声明式块级渲染注册表与可扩展自定义围栏插件 |
| [paging-engine](https://github.com/TidaltoLabs/paging-engine) | L1 | Node | `repos/paging-engine` | 基于 Paged.js 的浏览器分页引擎与 Markdown/图表/Mermaid 适配器 |
| [paging-pdf](https://github.com/TidaltoLabs/paging-pdf) | L2 | Node | `repos/paging-pdf` | 基于分页结果的 Node.js (Playwright) 与 Electron PDF 导出驱动 |
| [markdown-document](https://github.com/TidaltoLabs/markdown-document) | L2 | Node | `repos/markdown-document` | 宿主无关 ExportConfig v4、语义文档结构、安全渲染与连续/分页双模式运行时 |
| [markdown-docx](https://github.com/TidaltoLabs/markdown-docx) | L2 | Node | `repos/markdown-docx` | 宿主无关 DOCX 协议、CSS 主题 Token 归一化、OOXML 变换与 Pandoc 运行时 |

## 依赖拓扑

```mermaid
flowchart TB
    subgraph L0["L0 · 基础能力层"]
        ECharts["markdown-echarts · 前端图表渲染"]
        EChartsPy["markdown-echarts-py · Python ECharts 校验与 AI 工具"]
        MermaidPy["markdown-mermaid-py · Python Mermaid 校验与保护"]
        Themes["markdown-themes · 主题引擎与主题包"]
        Stream["markdown-stream · 流式增量引擎"]
        FontPack["markdown-font-pack · 受校验字体包协议与打包"]
    end

    subgraph L1["L1 · 编排与扩展层"]
        Styler["markdown-block-styler · 声明式块级样式"]
        Paging["paging-engine · 通用分页引擎"]
    end

    subgraph L2["L2 · 导出驱动与文档核心层"]
        Pdf["paging-pdf · PDF 打印驱动"]
        Doc["markdown-document · 配置/语义/渲染/运行时核心"]
        Docx["markdown-docx · OOXML/主题Token/Pandoc核心"]
    end

    ECharts -. "v1 围栏协议同源" .- EChartsPy
    ECharts --> Paging
    ECharts -. "dev 测试夹具" .-> Styler
    Paging --> Pdf
    ECharts --> Doc
    Themes --> Doc
    Styler --> Doc
    Paging --> Doc
    Doc --> Docx
    Paging -. "browser peer" .-> Docx

    subgraph Hosts["下游宿主（按包管理锁文件消费）"]
        MorphDoc["MorphDoc（npm 消费）"]
        Server["morphdoc-server（独立无头服务 / GHCR）"]
        PyHost["Python AI / 后端宿主（PyPI 消费）"]
    end

    ECharts --> MorphDoc
    Themes --> MorphDoc
    Stream --> MorphDoc
    L1 --> MorphDoc
    L2 --> MorphDoc
    Doc --> Server
    Docx --> Server
    Pdf --> Server
    Themes --> Server
    FontPack --> MorphDoc
    FontPack --> Server
    FontPack -. "optional peer" .-> Docx
    EChartsPy --> PyHost
    MermaidPy --> PyHost
```

## 快速上手

要求 Node.js 22 或更高版本（推荐使用 `.nvmrc` 指定的 `26.13.1`）与 `pnpm`；校验 Python 子仓时需安装 `uv`（Python `>=3.10`）。

### 克隆并初始化全部子仓库

```zsh
git clone --recursive https://github.com/TidaltoLabs/markdown-kit.git
cd markdown-kit
```

如已克隆但未拉取子模块：

```zsh
pnpm run sync
```

### 日常协同命令

| 命令 | 说明 |
| --- | --- |
| `pnpm run status` | 查看全部 14 个子仓分支、标签、提交指针、脏状态及与 `origin/main` 差异 |
| `pnpm run sync` | 将子仓恢复对齐到总仓锁定的基准提交 |
| `pnpm run sync:remote` | 存在干净工作区检查的前提下，批量从远端 `main` 拉取子仓最新提交 |
| `pnpm run check` | 按 `L0 -> L1 -> L2` 拓扑顺序运行各子仓完整门禁（Node 走 `pnpm`，Python 走 `uv`） |
| `pnpm run check:fast` | 快速模式：Node 仅跑 `typecheck` 与 `test`，Python 仅跑 `mypy` 与 `pytest` |
| `pnpm run contract` | 执行 ECharts v1 跨语言黄金契约校验（比对前端与 Python 双端解析与拦截一致性） |
| `pnpm run matrix` | 扫描全生态公开 npm 包与 PyPI 包并检测跨仓依赖漂移 |
| `pnpm run matrix:strict` | 与 `matrix` 相同，存在跨仓版本漂移时返回非零退出码 |

常用分仓与分运行时筛选示例：

```zsh
node scripts/status.mjs --runtime python
node scripts/check.mjs --repo markdown-echarts-py,markdown-mermaid-py
node scripts/check.mjs --runtime node --fast
node scripts/contract-check.mjs --build
node scripts/sync.mjs --remote --repo markdown-themes
```

## 文档索引

- [协作规约](AGENTS.md)：跨仓工作流、拓扑发布顺序与子模块指针更新原则
- [生态架构](docs/ARCHITECTURE.md)：分层设计、跨语言同源契约边界与下游消费方式
- [版本兼容矩阵](docs/COMPATIBILITY.md)：当前锁定的子仓基线、npm/PyPI 包清单与跨仓版本对齐记录

## 下游宿主消费原则

下游产品仓库（如 [MorphDoc](https://github.com/TidaltoLabs/MorphDoc) 或 Python AI 服务）不挂载 `submodules/`，正式构建统一通过各自的 `package.json` + `pnpm-lock.yaml` 或 `pyproject.toml` / `requirements.txt` 消费已核验的公开 npm / PyPI 包。本总仓仅服务于生态研发者的多仓同步、跨仓联调与协同发版。
