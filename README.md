# markdown-kit

TidaltoLabs Markdown 与文档引擎生态协同总仓。用于统一聚合、协同演进与联调全部 `@tidaltolabs/*` 公用 Markdown 组件仓库，避免与具体宿主应用（如 [MorphDoc](https://github.com/TidaltoLabs/MorphDoc)）耦合。

> 本仓库仅作为多仓聚合与协同入口（`private: true`），不合并各子仓库 Git 历史，也不直接发布 npm 包。各组件仓库继续保持独立 CI、版本标签与 npm 发包节奏。

## 收编子仓库一览

| 仓库 | 层级 | 路径 | 职责说明 |
| --- | --- | --- | --- |
| [markdown-echarts](https://github.com/TidaltoLabs/markdown-echarts) | L0 | `repos/markdown-echarts` | 安全可验证的 ECharts YAML 围栏与浏览器 SVG/PNG 渲染库 |
| [markdown-themes](https://github.com/TidaltoLabs/markdown-themes) | L0 | `repos/markdown-themes` | Markdown 主题引擎、公共资产与 15 套独立主题包 |
| [markdown-stream](https://github.com/TidaltoLabs/markdown-stream) | L0 | `repos/markdown-stream` | 框架无关的流式增量分块、防闪烁修补与自定义围栏渲染引擎 |
| [markdown-block-styler](https://github.com/TidaltoLabs/markdown-block-styler) | L1 | `repos/markdown-block-styler` | markdown-it 声明式块级渲染注册表与可扩展自定义围栏插件 |
| [paging-engine](https://github.com/TidaltoLabs/paging-engine) | L1 | `repos/paging-engine` | 基于 Paged.js 的浏览器分页引擎与 Markdown/图表/Mermaid 适配器 |
| [paging-pdf](https://github.com/TidaltoLabs/paging-pdf) | L2 | `repos/paging-pdf` | 基于分页结果的 Node.js (Playwright) 与 Electron PDF 导出驱动 |

## 依赖拓扑

```mermaid
flowchart TB
    subgraph L0["L0 · 基础能力层"]
        ECharts["markdown-echarts · 图表渲染"]
        Themes["markdown-themes · 主题引擎与主题包"]
        Stream["markdown-stream · 流式增量引擎"]
    end

    subgraph L1["L1 · 编排与扩展层"]
        Styler["markdown-block-styler · 声明式块级样式"]
        Paging["paging-engine · 通用分页引擎"]
    end

    subgraph L2["L2 · 导出驱动层"]
        Pdf["paging-pdf · PDF 打印驱动"]
    end

    ECharts --> Paging
    ECharts -. "dev 测试夹具" .-> Styler
    Paging --> Pdf

    subgraph Hosts["下游宿主（按 npm 锁文件消费）"]
        MorphDoc["MorphDoc"]
        OtherHost["其他文档与前端宿主"]
    end

    L0 --> Hosts
    L1 --> Hosts
    L2 --> Hosts
```

## 快速上手

要求 Node.js 22 或更高版本（推荐使用 `.nvmrc` 指定的 `26.13.1`）与 `pnpm`。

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
| `pnpm run status` | 查看全部 6 个子仓分支、标签、提交指针、脏状态及与 `origin/main` 差异 |
| `pnpm run sync` | 将子仓恢复对齐到总仓锁定的基准提交 |
| `pnpm run sync:remote` | 存在干净工作区检查的前提下，批量从远端 `main` 拉取子仓最新提交 |
| `pnpm run check` | 按 `L0 -> L1 -> L2` 拓扑顺序运行各子仓完整门禁（可传 `--install` 自动装依赖） |
| `pnpm run check:fast` | 快速模式：仅在各子仓运行 `typecheck` 与 `test` |
| `pnpm run matrix` | 扫描全生态 25 个公开 npm 包并检测跨仓 `@tidaltolabs/*` 版本漂移 |
| `pnpm run matrix:strict` | 与 `matrix` 相同，存在跨仓版本漂移时返回非零退出码 |

常用单仓筛选示例：

```zsh
node scripts/status.mjs --repo paging-engine,markdown-echarts
node scripts/check.mjs --repo markdown-echarts --fast
node scripts/sync.mjs --remote --repo markdown-themes
```

## 文档索引

- [协作规约](AGENTS.md)：跨仓工作流、拓扑发布顺序与子模块指针更新原则
- [生态架构](docs/ARCHITECTURE.md)：分层设计、公开契约边界与下游消费方式
- [版本兼容矩阵](docs/COMPATIBILITY.md)：当前锁定的子仓基线、npm 包清单与跨仓版本对齐记录

## 下游宿主消费原则

下游产品仓库（如 [MorphDoc](https://github.com/TidaltoLabs/MorphDoc)）不再挂载 `submodules/`，正式构建统一通过各自的 `package.json` 与 `pnpm-lock.yaml` 消费已核验的公开 npm 包。本总仓仅服务于生态研发者的多仓同步、跨仓联调与协同发版。
