# 记忆库导出（2026-11-29）

涟漪 2026-11-29 决定：sagitta 预设退役、DSH 换轨之前，把记忆库从 Cloudflare D1 导出成仓库内可读的 markdown，避免唯一的经验库只存在于单一云端。

- 总数：**192** 条
- 导出时间：2026-11-29T06:02:57.058Z
- 覆盖流：sagitta / ripple / personal-projects / company-projects
- 覆盖状态：captured / digested / corroborated / validated / superseded / archived（含 archived / superseded）
- Worker 版本：v1.6.0（health 探活返回 ok:true）

## 文件

| 文件 | 条数 |
|---|---:|
| `company-projects.md` | 53 |
| `personal-projects.md` | 3 |
| `ripple.md` | 48 |
| `sagitta.md` | 88 |

## 原始备份

同一批数据的机器可读原件是 `memory-export-20261129.jsonl`（JSONL，首行 header，其后每条一行）。
它没有进仓库（体积与内容敏感性），保留在工作区 `archives/memory-export-20261129.jsonl`。
需要还原时用 `sagitta-memory` 仓库的 `scripts/import-memory.mjs`（该仓库已归档，bundle 见 `../2026-08-sagitta-memory/history.bundle`）。
