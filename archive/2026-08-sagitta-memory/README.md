# 归档：sagitta-memory（2026-08 记忆模块仓库）

## 这是什么

`@sagitta/memory` 的第一版独立仓库：记忆模块插件 + Cloudflare Worker/D1 服务端。

- 本地提交 `a04b5c5`（2026-08-28，`chore: initial sagitta-memory plugin package`）
- 远程 `git@github.com:PureDimension/sagitta-memory.git` 已存在，但**这条本地提交从未推上去**，
  且远程历史此后经过重写（归档时本地落后 17 个提交）

2026-11-29 工作区迁移时归档并删除本地目录，原因：记忆插件的现行实现已在 `sagitta-agent`
主仓库中演进（并已随 `archive/legacy-2026-10-15/plugins/memory` 一并留档），
独立仓库的本地提交只作历史留痕。

## 目录内容

| 文件 | 说明 |
|---|---|
| `history.bundle` | 该仓库全部 refs 的完整 git 历史（含未推送的 `a04b5c5`） |
| `MODULE-README.md` | 当时的模块说明（配置项、凭据纪律、导入导出脚本用法） |
| `worker/` | Worker 源码快照：`worker.js`（970 行）、`schema.sql`、migrations、部署说明 |

**未归档**：`.env.local`（含 Cloudflare API Token / Access service token，不进版本库）；
`lib/`、`test/`、`scripts/` 的实现保留在 `history.bundle` 内。

## 记忆数据本身

记忆条目**不在**这个仓库里，而在 Cloudflare D1 中。同一批数据的可读导出见
`../memory-export-20261129/`（192 条，2026-11-29 导出，Worker v1.6.0 探活 ok）。

## 还原方法

```powershell
git clone archive/2026-08-sagitta-memory/history.bundle sagitta-memory-restored
```

归档时间：2026-11-29
