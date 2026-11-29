# 归档：sagitta-experience（2026-08 前身仓库）

## 这是什么

`sagitta-experience` 是 Sagitta 的**第一个正式仓库**（2026-08-24 ~ 2026-08-26 建立，14 个提交，`master` 分支），
当时承担三件事：经验文档、记忆系统设计、插件原型。它从未配置 git remote，历史上只存在于一台机器的
`D:\workspace\sagitta-experience`。

2026-11-29 工作区迁移时，它被整体归档到这里并删除本地目录，原因是：

1. 其中的**代码原型已被 `sagitta-agent` 仓库取代** —— `cloudflare-worker/` → `worker/`，
   `memory-plugin/` → `plugins/memory`，`sagitta-auto-advance/` → `plugins/auto-advance`，
   `sagitta-updater/` 已随 updater 退役删除。
2. 其中的**文档独一无二**，任何远程都没有第二份：`涟漪-个人档案.md`、`L0-宪法.md`、`codex.md`、
   `memory-system-design.md`（记忆库 v1.2/v1.3 分数驱动信任的原始设计）、`design-review*.md`、
   `security-discipline-2026-08-25.md` 等。
3. 历史账本 `TASKS.md`（145 行）/ `TASKS-ARCHIVE.md` 是文件版任务系统（已退役）的审计痕迹。

## 目录内容

| 文件 | 说明 |
|---|---|
| `涟漪-个人档案.md` | 涟漪的个人档案（身份基线，57 行） |
| `L0-宪法.md` | 身份、边界、指挥链纪律、回滚经验种子 |
| `codex.md` | 「codex 作为武器」自省 + 对我自己理解的逆向复核 |
| `memory-system-design.md` | 记忆/经验系统设计 v1.2（273 行） |
| `design-review.md` / `design-review-v2.md` | 设计评审两版 |
| `auto-continue-module-design.md` | 自主推进模块早期设计 |
| `memory-batch-01-涟漪经验-2026-08-26.md` 等 | 早期记忆素材批次 |
| `TASKS.md` / `TASKS-ARCHIVE.md` | 已退役的文件版任务系统账本 |
| `docs/` | 早期原型说明与 `sagitta-design.md`、`workspace-layout-20260826.md` |
| `history.bundle` | **完整 git 历史**（`git bundle` 全 refs，可用 `git clone history.bundle` 还原） |

## 未归档的内容（有意丢弃）

- `.env`（含凭据，不进入版本库）
- `.chrome-auto-advance-smoke-20260828/`（66 MB 浏览器冒烟测试产物）
- `session-4b10f182-dump.txt`（会话转储，留在工作区 `archives/root-docs-20261129/`）
- 19 项未提交改动中的插件代码副本（已被 `sagitta-agent` 现行实现取代）

## 还原方法

```powershell
git clone archive/2026-08-sagitta-experience/history.bundle sagitta-experience-restored
```

归档时间：2026-11-29
