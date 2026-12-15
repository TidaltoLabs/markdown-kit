# AGENTS.md

本文件规定 `TidaltoLabs/markdown-kit` 总仓的协作边界、跨仓更新流程与开发约定。

## 1. 总仓定位与边界

- **只聚合，不合并**：14 个子仓库（`repos/*`，涵盖 Node.js npm 生态 30 个公开包与 Python PyPI 生态 3 个公开包）各自保留独立的 Git 历史、CI/CD、版本号与发布流水线。禁止将总仓改造成直接耦合源码的 Monorepo。
- **不直接发包**：根目录 `package.json` 保持 `private: true`，零外部运行依赖；协同脚本全部使用原生 Node.js ESM（`>=22`），并在执行 Python 子仓检查时调用本机 `uv`。
- **下游纯包管理消费**：下游宿主通过锁文件消费已发布的 `@tidaltolabs/*`（npm）或 `tidaltolabs-*`（PyPI）包，禁止生产构建直接引用本地子模块源码目录。

## 2. 语言与代码规范

- 所有文档、提交说明、进度记录与代码注释统一使用 **简体中文**（标识符、命令、提交前缀及英文 i18n 词条除外）。
- Mermaid 图表中的中文节点或标题文字必须使用英文双引号包裹。
- 协同脚本（`scripts/*.mjs`）遵循 `.editorconfig`（UTF-8、LF、2 空格缩进、无尾随空格）。
- Python 子仓必须采用 **PEP 420 原生命名空间包**（`src/tidaltolabs/` 下严禁放置 `__init__.py`），确保各 `tidaltolabs-*` 包共存安装不互相遮蔽。

## 3. 依赖拓扑与发布顺序

跨仓改动与发版必须严格遵循由底层向高层的拓扑顺序（`L0 -> L1 -> L2`）：

1. **L0（基础库）**：`markdown-echarts`、`markdown-echarts-py`、`markdown-mermaid`、`markdown-mermaid-py`、`markdown-themes`、`markdown-stream`、`markdown-font-pack`、`table-export`、`morphdoc-py`
   - 若涉及 ECharts 围栏 v1 协议或安全白名单变更，须保持 `markdown-echarts` 与 `markdown-echarts-py` 契约同步更新。
   - **全 14 仓严格锁步统一版本纪律（自 `v0.6.0` 起生效）**：每次 `markdown-kit` 发布版本（正式版 `vX.Y.Z` 或预发布版 `vX.Y.Z-beta.N` / `vX.Y.Z-rc.N`）时，**全部 14 个子仓（30 个 npm 包 + 3 个 PyPI 包）必须锁步统一升版、更新各自 `CHANGELOG.md`、按 `L0 -> L1 -> L2` 拓扑对齐跨仓依赖并同步推送 Tag 发布**（即使个别子仓当轮无功能代码修改也须同步发版，严禁再保留参差不齐的混用版本号）。
   - 官方无头服务 `TidaltoLabs/morphdoc-server` 与 `markdown-kit` 保持主次版本号同步对齐（如 `v0.6.0`）。
   - **拓扑例外说明**：`markdown-font-pack`（L0）对 `@tidaltolabs/markdown-docx`（L2）声明的可选 `peerDependencies` 保持向下/向后兼容范围（`>=0.1.0`），避免在 L0 阶段触发 L0→L2 反向依赖死锁。
   - Python 子仓通过推送语义化 tag `vX.Y.Z`（或预发布 tag 对应 PEP 440 版本如 `X.Y.ZbN`）触发 GitHub Actions + PyPI OIDC Trusted Publishers 自动发版；Node 子仓通过对应 tag 触发 npm OIDC 自动发版。
2. **L1（适配与扩展层）**：`markdown-block-styler`、`paging-engine`
3. **L2（导出驱动与核心层）**：`paging-pdf`、`markdown-document`、`markdown-docx`
4. **总仓指针收口**：上游子仓打 tag 并发布 npm / PyPI 后，在总仓更新对应 `repos/*` 指针与 `docs/COMPATIBILITY.md`

严禁跳过上游发版直接在下游硬写未验证的版本引用。

## 4. 协同工作流

1. **只读巡检**：开工前先运行 `pnpm run status` 与 `pnpm run matrix`，确认各子仓指针状态及跨仓依赖漂移情况。
2. **子仓独立提交**：涉及具体组件修改时，进入对应 `repos/<name>` 目录切分支开发、提交、通过本仓验证并推至该子仓远端，不要直接在总仓提交游离修改。
3. **跨仓本地联调**：如需在发版前跨仓验证未发布改动，Node 子仓使用 `pnpm pack` 生成 tarball，Python 子仓使用 `uv build` 生成 wheel 进行隔离验测，验证完成后恢复干净状态再推进正式发版。
4. **总仓基线对齐**：子仓合并到 `main` 并稳定后，使用 `pnpm run sync:remote` 更新指针，运行 `pnpm run check`（或按 `--repo` / `--runtime` 分仓检查）后，在总仓一次提交更新指针与 `docs/COMPATIBILITY.md`。

## 5. 验证清单

在向 `markdown-kit` 推送提交前，至少确认：

- `node scripts/status.mjs` 无异常或意外游离脏状态；
- `node scripts/version-matrix.mjs --strict --lockstep` 输出准确且全仓版本号与跨仓依赖无漂移；
- `git diff --check` 无空白错误；
- 若更新了基线指针，`docs/COMPATIBILITY.md` 与对应子仓实际 commit/tag 完全一致。
