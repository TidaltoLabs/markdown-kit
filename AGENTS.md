# AGENTS.md

本文件规定 `TidaltoLabs/markdown-kit` 总仓的协作边界、跨仓更新流程与开发约定。

## 1. 总仓定位与边界

- **只聚合，不合并**：6 个子仓库（`repos/*`）各自保留独立的 Git 历史、CI/CD、版本号与 npm 发布流水线。禁止将总仓改造成直接耦合源码的 Monorepo。
- **不直接发包**：根目录 `package.json` 保持 `private: true`，零外部运行依赖；协同脚本全部使用原生 Node.js ESM（`>=22`）。
- **下游纯 npm 消费**：下游宿主（例如 `MorphDoc`）通过锁文件消费已发布的 `@tidaltolabs/*` npm 包，禁止生产构建直接引用本地子模块源码目录。

## 2. 语言与代码规范

- 所有文档、提交说明、进度记录与代码注释统一使用 **简体中文**（标识符、命令及提交前缀除外）。
- Mermaid 图表中的中文节点或标题文字必须使用英文双引号包裹。
- 协同脚本（`scripts/*.mjs`）遵循 `.editorconfig`（UTF-8、LF、2 空格缩进、无尾随空格）。

## 3. 依赖拓扑与发布顺序

跨仓改动与发版必须严格遵循由底层向高层的拓扑顺序（`L0 -> L1 -> L2`）：

1. **L0（基础库）**：`markdown-echarts`、`markdown-themes`、`markdown-stream`
2. **L1（适配与扩展层）**：`markdown-block-styler`、`paging-engine`
3. **L2（导出驱动层）**：`paging-pdf`
4. **总仓指针收口**：上游子仓打 tag 并发布 npm 后，在总仓更新对应 `repos/*` 指针与 `docs/COMPATIBILITY.md`

严禁跳过上游发版直接在下游硬写未验证的版本引用。

## 4. 协同工作流

1. **只读巡检**：开工前先运行 `pnpm run status` 与 `pnpm run matrix`，确认各子仓指针状态及跨仓依赖漂移情况。
2. **子仓独立提交**：涉及具体组件修改时，进入对应 `repos/<name>` 目录切分支开发、提交、通过本仓验证并推至该子仓远端，不要直接在总仓提交游离修改。
3. **跨仓本地联调**：如需在发版前跨仓验证未发布改动，可在对应子仓使用 `pnpm pack` 生成 tarball 进行局部隔离验测，验证完成后恢复干净状态再推进正式发版。
4. **总仓基线对齐**：子仓合并到 `main` 并稳定后，使用 `pnpm run sync:remote` 更新指针，运行 `pnpm run check`（或分仓检查）后，在总仓一次提交更新指针与 `docs/COMPATIBILITY.md`。

## 5. 验证清单

在向 `markdown-kit` 推送提交前，至少确认：

- `node scripts/status.mjs` 无异常或意外游离脏状态；
- `node scripts/version-matrix.mjs` 输出准确；
- `git diff --check` 无空白错误；
- 若更新了基线指针，`docs/COMPATIBILITY.md` 与对应子仓实际 commit/tag 完全一致。
