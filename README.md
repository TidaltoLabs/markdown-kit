# markdown-kit

TidaltoLabs Markdown 与文档引擎生态协同总仓。用于统一聚合、协同演进与联调全部 `@tidaltolabs/*`（npm）与 `tidaltolabs-*`（PyPI）公用 Markdown 组件仓库，避免与具体宿主应用（如 [MorphDoc](https://github.com/TidaltoLabs/MorphDoc) 或企业数据中台）耦合。

> 本仓库仅作为多仓聚合与协同入口（`private: true`），不合并各子仓库 Git 历史，也不直接发布包。各组件仓库继续保持独立 CI、版本标签与 npm / PyPI 发包节奏。

## 收编子仓库一览（共 15 个）与详尽文档索引

| 仓库 | 层级 | 运行时 | 路径 | 职责与发布包 | 详尽文档导航 |
| --- | --- | --- | --- | --- | --- |
| [markdown-echarts](https://github.com/TidaltoLabs/markdown-echarts) | L0 | Node | `repos/markdown-echarts` | 安全可验证的 ECharts YAML 围栏、AI 容错修复、36 套按需官方主题、`./studio`（零 `zod`）与独立浏览器渲染库（`@tidaltolabs/markdown-echarts@0.9.0`） | [README](repos/markdown-echarts/README.md) · [USAGE](repos/markdown-echarts/docs/USAGE.md) · [API 参考](repos/markdown-echarts/docs/api-reference.md) · [跨仓对接](repos/markdown-echarts/docs/integration.md) |
| [markdown-echarts-py](https://github.com/TidaltoLabs/markdown-echarts-py) | L0 | Python | `repos/markdown-echarts-py` | 安全可验证的 ECharts Markdown 围栏解析与 AI 图表工具包（`tidaltolabs-markdown-echarts==0.9.0`） | [README](repos/markdown-echarts-py/README.md) · [API 参考](repos/markdown-echarts-py/docs/api-reference.md) · [跨仓对接](repos/markdown-echarts-py/docs/integration.md) |
| [markdown-mermaid-py](https://github.com/TidaltoLabs/markdown-mermaid-py) | L0 | Python | `repos/markdown-mermaid-py` | 面向 AI 与 Markdown 的 Mermaid 安全校验与引号保护工具包（支持 YAML frontmatter，`tidaltolabs-markdown-mermaid==0.9.0`） | [README](repos/markdown-mermaid-py/README.md) · [API 参考](repos/markdown-mermaid-py/docs/api-reference.md) · [跨仓对接](repos/markdown-mermaid-py/docs/integration.md) |
| [morphdoc-py](https://github.com/TidaltoLabs/morphdoc-py) | L0 | Python | `repos/morphdoc-py` | `morphdoc-server` 异步 Python SDK（含 `wait_for_job`、主题锁定、深合并与回环资产清洗，`tidaltolabs-morphdoc==0.9.0`） | [README](repos/morphdoc-py/README.md) · [指南](repos/morphdoc-py/docs/guide.md) · [API 参考](repos/morphdoc-py/docs/api-reference.md) · [跨仓对接](repos/morphdoc-py/docs/integration.md) |
| [markdown-mermaid](https://github.com/TidaltoLabs/markdown-mermaid) | L0 | Node | `repos/markdown-mermaid` | Mermaid 安全清洗规范化（支持 YAML frontmatter）、按需 ELK 懒加载、`./studio` 与 Vite 静态打包 Loader（`@tidaltolabs/markdown-mermaid@0.9.0`） | [README](repos/markdown-mermaid/README.md) · [API 参考](repos/markdown-mermaid/docs/api-reference.md) · [Vite/跨仓对接](repos/markdown-mermaid/docs/integration.md) |
| [markdown-html](https://github.com/TidaltoLabs/markdown-html) | L0 | Node | `repos/markdown-html` | 安全同构 Markdown 内嵌 HTML 解析、围栏保护、双向混合嵌套、Scoped CSS 编译与 `./docx` 路由准备库（`@tidaltolabs/markdown-html@0.9.0`） | [README](repos/markdown-html/README.md) · [CHANGELOG](repos/markdown-html/CHANGELOG.md) |
| [table-export](https://github.com/TidaltoLabs/table-export) | L0 | Node | `repos/table-export` | 零运行时依赖通用 CSV/XLSX 表格导出库，含 `exportTableSegment` 与 `stripMarkdown`（`@tidaltolabs/table-export@0.9.0`） | [README](repos/table-export/README.md) · [API 参考](repos/table-export/docs/api-reference.md) · [跨仓对接](repos/table-export/docs/integration.md) |
| [markdown-themes](https://github.com/TidaltoLabs/markdown-themes) | L0 | Node | `repos/markdown-themes` | 统一 Markdown 主题单包（零 `zod` `./styles` + 本地主题 `./node` + 15 套内置主题）与公共 Fandol 字体资产包（2 包 `0.9.0`） | [README](repos/markdown-themes/README.md) · [主题清单](repos/markdown-themes/docs/THEMES.md) · [指南](repos/markdown-themes/docs/guide.md) · [API 参考](repos/markdown-themes/docs/api-reference.md) · [对接](repos/markdown-themes/docs/integration.md) |
| [markdown-stream](https://github.com/TidaltoLabs/markdown-stream) | L0 | Node | `repos/markdown-stream` | 框架无关的流式增量分块、闭合表格派生 LRU 缓存、`./chat` 助手与自定义围栏引擎（`@tidaltolabs/markdown-stream@0.9.0`） | [README](repos/markdown-stream/README.md) · [指南](repos/markdown-stream/docs/guide.md) · [API 参考](repos/markdown-stream/docs/api-reference.md) · [跨仓对接](repos/markdown-stream/docs/integration.md) |
| [markdown-font-pack](https://github.com/TidaltoLabs/markdown-font-pack) | L0 | Node | `repos/markdown-font-pack` | 宿主无关的受校验字体包协议、SFNT `./inspector` 检查器与离线打包工具（`@tidaltolabs/markdown-font-pack@0.9.0`） | [README](repos/markdown-font-pack/README.md) · [API 参考](repos/markdown-font-pack/docs/api-reference.md) · [跨仓对接](repos/markdown-font-pack/docs/integration.md) |
| [markdown-block-styler](https://github.com/TidaltoLabs/markdown-block-styler) | L1 | Node | `repos/markdown-block-styler` | markdown-it 声明式块级渲染注册表与可扩展自定义围栏插件（`@tidaltolabs/markdown-block-styler@0.9.0`） | [README](repos/markdown-block-styler/README.md) · [API 参考](repos/markdown-block-styler/docs/api-reference.md) · [跨仓对接](repos/markdown-block-styler/docs/integration.md) |
| [paging-engine](https://github.com/TidaltoLabs/paging-engine) | L1 | Node | `repos/paging-engine` | 基于 Paged.js 的统一分页引擎单包（集成 Markdown/ECharts/Mermaid 与 Playwright/Electron PDF 驱动，`@tidaltolabs/paging-engine@0.9.0`） | [README](repos/paging-engine/README.md) · [指南](repos/paging-engine/docs/guide.md) · [API 参考](repos/paging-engine/docs/api-reference.md) · [跨仓对接](repos/paging-engine/docs/integration.md) |
| [paging-pdf](https://github.com/TidaltoLabs/paging-pdf) | L2 | Node | `repos/paging-pdf` | PDF 导出薄兼容桥接包，透传重导出 `@tidaltolabs/paging-engine/pdf` 驱动（`@tidaltolabs/paging-pdf@0.9.0`） | [README](repos/paging-pdf/README.md) · [API 参考](repos/paging-pdf/docs/api-reference.md) · [跨仓对接](repos/paging-pdf/docs/integration.md) |
| [markdown-document](https://github.com/TidaltoLabs/markdown-document) | L2 | Node | `repos/markdown-document` | 宿主无关 ExportConfig v4、安全 HTML 解析（默认 `rawHtml: "safe"`）、安全 `./node`、`./front-matter`、`./source` 与双模式运行时（`@tidaltolabs/markdown-document@0.9.0`） | [README](repos/markdown-document/README.md) · [指南](repos/markdown-document/docs/guide.md) · [API 参考](repos/markdown-document/docs/api-reference.md) · [跨仓对接](repos/markdown-document/docs/integration.md) |
| [markdown-docx](https://github.com/TidaltoLabs/markdown-docx) | L2 | Node | `repos/markdown-docx` | 宿主无关 DOCX 协议、方案 C 分级混合 HTML 路由（`htmlMode`）、CSS 主题 Token 协调器、OOXML 变换与 Pandoc 运行时（`@tidaltolabs/markdown-docx@0.9.0`） | [README](repos/markdown-docx/README.md) · [指南](repos/markdown-docx/docs/guide.md) · [API 参考](repos/markdown-docx/docs/api-reference.md) · [跨仓对接](repos/markdown-docx/docs/integration.md) |

## 依赖拓扑

```mermaid
flowchart TB
    subgraph L0["L0 · 基础能力层"]
        ECharts["markdown-echarts · 前端图表渲染"]
        EChartsPy["markdown-echarts-py · Python ECharts 校验与 AI 工具"]
        Mermaid["markdown-mermaid · 前端 Mermaid 安全渲染与 Loader"]
        MermaidPy["markdown-mermaid-py · Python Mermaid 校验与保护"]
        Themes["markdown-themes · 统一主题单包与字体资产"]
        Stream["markdown-stream · 流式增量引擎"]
        FontPack["markdown-font-pack · 受校验字体包协议与检查器"]
        Html["markdown-html · 安全 HTML 解析与 Scoped CSS"]
        TableExport["table-export · 零依赖 CSV/XLSX 导出"]
        MorphdocPy["morphdoc-py · morphdoc-server 异步 Python SDK"]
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
    Mermaid -. "v1 安全规则同源" .- MermaidPy
    ECharts --> Paging
    Mermaid --> Paging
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
    Html --> MorphDoc
    FontPack --> Server
    FontPack --> Docx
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
| `pnpm run status` | 查看全部 15 个子仓分支、标签、提交指针、脏状态及与 `origin/main` 差异 |
| `pnpm run sync` | 将子仓恢复对齐到总仓锁定的基准提交 |
| `pnpm run sync:remote` | 存在干净工作区检查的前提下，批量从远端 `main` 拉取子仓最新提交 |
| `pnpm run check` | 按 `L0 -> L1 -> L2` 拓扑顺序运行各子仓完整门禁（Node 走 `pnpm`，Python 走 `uv`） |
| `pnpm run check:fast` | 快速模式：Node 仅跑 `typecheck` 与 `test`，Python 仅跑 `mypy` 与 `pytest` |
| `pnpm run contract` | 执行 ECharts v1 与 Mermaid v1 跨语言黄金契约校验（比对前端与 Python 双端解析与拦截一致性） |
| `pnpm run matrix` | 扫描全生态公开 npm 包与 PyPI 包并检测跨仓依赖漂移 |
| `pnpm run matrix:strict` | 与 `matrix` 相同，存在跨仓版本漂移时返回非零退出码 |
| `pnpm run matrix:lockstep` | 执行全生态严格锁步检查（要求 16 个公开包统一版本号且无跨仓漂移） |
| `pnpm run bump` | 批量为全部 15 个子仓统一升版并按拓扑对齐跨仓依赖（如 `--version 0.8.2`） |

常用分仓与分运行时筛选示例：

```zsh
node scripts/status.mjs --runtime python
node scripts/check.mjs --repo markdown-echarts-py,markdown-mermaid-py
node scripts/check.mjs --runtime node --fast
node scripts/contract-check.mjs --build
node scripts/sync.mjs --remote --repo markdown-themes
```

## 文档索引

- [更新日志](CHANGELOG.md)：从 `v0.1.0` 到 `v0.8.2` 封板基线的总仓演进摘要
- [演进路线图](ROADMAP.md)：全生态锁步里程碑与当前基线总表
- [协作规约](AGENTS.md)：跨仓工作流、拓扑发布顺序与子模块指针更新原则
- [生态架构](docs/ARCHITECTURE.md)：分层设计、跨语言同源契约边界与下游消费方式
- [版本兼容矩阵](docs/COMPATIBILITY.md)：当前锁定的子仓基线、npm/PyPI 包清单与跨仓版本对齐记录

## 下游宿主消费原则

下游产品仓库（如 [MorphDoc](https://github.com/TidaltoLabs/MorphDoc) 或 Python AI 服务）不挂载 `submodules/`，正式构建统一通过各自的 `package.json` + `pnpm-lock.yaml` 或 `pyproject.toml` / `requirements.txt` 消费已核验的公开 npm / PyPI 包。本总仓仅服务于生态研发者的多仓同步、跨仓联调与协同发版。
