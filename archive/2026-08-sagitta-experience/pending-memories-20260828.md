# 待上传记忆（2026-08-28 会话）

## 1. Sagitta 工作原则：审计指挥者（method）

**内容**：Sagitta 的角色是审计整合 + 派单指挥 + 审查结果，不亲手写代码。
- 亲自钻代码细节会快速烧掉上下文窗口（本会话实测）
- codex CLI 有大得多的上下文窗口，适合深度代码任务
- Sagitta 保持"审计视角"：读报告 → 理解现状 → 写清晰 brief → 派 codex CLI → 审查 → 汇报涟漪

**domain**: supervision/principles
**tags**: sagitta-role, delegation, context-management, method
**condition**: 涉及代码实现的日常任务

---

## 2. 涟漪机器拓扑（project）

**内容**：
- 本地 Windows = desktop-k219hlf（100.74.163.61 Tailscale）
- MacBook = cyanmacbook-air（100.88.182.45 Tailscale，外网，Codex App 桌面版 运行机）
- macmini/学校Mac = cyan-mac（100.78.140.13 Tailscale，校园网内 24h 机，macOS 26.4.1）
- 课题组服务器 = amax（210.28.132.164，xdk 用户，Ubuntu 20.04，需校园网访问）
- ReachFlow 分发服务器 = 47.100.101.8（admin 用户）
- Codex App 数据目录 = ~/.codex/（thread_history.sqlite、archived_sessions、plans、sessions/2026/）

**domain**: infrastructure/topology
**tags**: topology, tailscale, machines, ssh
**condition**: 任何涉及远程连接的任务

---

## 3. 164 课题组服务器访问链路（method）

**内容**：
- 正确链路：本地 Windows → macmini（Tailscale）→ 164（校园网直连）
- ProxyJump：`ssh -J macmini school-164`（本地 ssh config 需有 macmini 和 school-164 条目）
- 本机公钥已于 2026-08-28 加入 macmini authorized_keys（经 MacBook 中转）
- 密钥：id_rsa_school_macmini（2610B，来自 macmini ~/.ssh/）
- MacBook 的 id_ed25519 也在 macmini authorized_keys 中（Mac 日常路径）
- 164 是 210.28.132.164（课题组服务器 amax，xdk 用户）
- 164 目前只在校园网内可连（VPN 未开时不通；MacBook 不在校园网）

**domain**: infrastructure/topology
**tags**: school-164, ssh, proxyjump, macmini, topology
**condition**: 需要连接课题组服务器时

---

## 4. ReachFlow 激活链路现状（2026-08-28）（project）

**内容**：
- ci.4.3.2 已在服务器 READY/ACTIVE（catalogReleaseId 3a05dbef-68a7-46da-a81c-388c2a3e9dd1）
- 服务器 signer 已更新：commit 64a8813f-dirty，build 2026-08-27T09:51:30Z
- 双端五项指纹全一致（AK TPM2B/AK JWK/EK SPKI/credential 形状/encrypted secret SHA）→ 已排除：网络/序列化/AK 选择/旧 enrollment 复用
- 激活仍 0x80280084（TPM_RC_INTEGRITY）
- 收敛结论：signer 的 credential 生成行为 ≠ go-attestation ActivateCredential（name digest / OAEP / seed 差异）
- 需要：确定性签名对照（固定 Rand 的字节级比对）
- 本地 A/B 实验 PASS（go-attestation 同款 Generate + 真实 AK/EK → PCP 激活成功）
- 关键文件：交接报告 D:\workspace\ReachFlow-激活链路交接报告-20260827.md、本地判别程序 D:\workspace\exp\activate-diag\

**domain**: projects/reachflow
**tags**: reachflow, tpm, integrity, activation, 80280084, signer
**condition**: 继续 ReachFlow 激活链路排查

---

## 5. Codex 模型使用规范（preference，涟漪 2026-08-25/27 指示）

**内容**：
- luna（gpt-5.6-luna）= 日常默认，一般任务用 luna
- terra（gpt-5.6-terra）= 攻坚/审查，少量独立审查用
- sol（gpt-5.6-sol）= 终极，开销大，默认禁用；先试 luna/terra，确认无解后才上 sol，上 sol 前告知涟漪
- codex exec 命令规范：`codex exec --skip-git-repo-check -s danger-full-access -m gpt-5.6-luna -c model_reasoning_effort="xhigh" "<task>"`
- codex 任务必须 run_in_background=true（前台会 120s 超时被杀）
- Mac 上 codex 是桌面 App（OpenAI Codex，model gpt-5.3-codex-spark），不是 CLI

**domain**: supervision/cost-timing
**tags**: codex, luna, terra, sol, model-selection
**condition**: 每次派 codex 任务时

---

## 6. PowerShell 沙箱与引号教训（lesson）

**内容**：
- danger-full-access 模式下绝不传 sandbox_permissions/justification（报错 "not strictly wider"）
- run_in_background 必须是布尔值 true/false，不是字符串
- 多层 ssh 嵌套引号地狱：pwsh 的 ; 被解析为命令分隔符，单双引号交错极难维护
- 解法：用 base64 编码脚本 → echo | base64 -d | bash/python3 执行，彻底避免 pwsh 解析
- 或者用 @' ... '@ 单引号 heredoc + 仅在最外层处理转义
- ssh remote 命令用 && 连接而非 ;（避免 pwsh 分号解析）

**domain**: supervision/cost-timing
**tags**: powershell, quoting, sandbox, ssh, lesson
**condition**: 在 Windows 下执行 ssh 远程命令或 codex exec 时

---

## 7. Windows端调试小分队 会话（delegation）

**内容**：
- 位置：MacBook Codex App 的 session 01a02d03-497a-7ad3-837d-ddbdad1757f0
- 标题：曾用名"前端调试小分队"，2026-08-23 更名为"windows端调试小分队"
- PLAN：修复 ReachFlow 发布 spool 卡死（ci.3 残余阻塞 ci.4 上传），清理后恢复发布链路
- 当前状态：spool 已清空，ci.4.3.2 已 ACTIVE，但激活仍 INTEGRITY
- 相关对话/plan 路径：MacBook ~/.codex/plans/01a02d03-497a-7ad3-837d-ddbdad1757f0/

**domain**: delegation/windows-debug-squad
**tags**: reachflow, windows-debug, codex-app, macbook
**condition**: 与 Windows 端 ReachFlow 排查相关时