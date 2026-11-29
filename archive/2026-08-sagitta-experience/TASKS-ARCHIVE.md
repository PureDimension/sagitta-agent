# Sagitta 任务归档（v1 · 2026-08-29 起双文件制：当前 TASKS.md + 本归档）

> 已完成/结案条目移至此，保留结论文本，不再参与当前状态渲染。

## ReachFlow 分发链路激活排查（MAIN）✅ 结案 08-29

- **根因**：双击从网络下载的带 MOTW（Zone.Identifier ZoneId=3）未签名 bootstrap → Windows 保护链（ShellExecute/附件管理器）影响 TPM/NCrypt 访问 → 0x80280084
- **决定性证据**：同一 handoff 30cf6ba5、同一文件（ReachFlowBootstrap (13).exe）——涟漪双击 → FAIL（日志 8382B）；Sagitta 脚本 Start-Process → PASS（ActivateCredentialWithEK=PASS、exit 0、日志 3942B）。唯一差异=启动路径
- **服务器四轮洗清**：两单离线重放 PASS + codex 直跑 PASS + 三路 name 全等（signer=go-attestation v0.5.1 原版无偏差）
- **其它洗清项**：服务器 4 次 / cwd / 二进制 SHA 全等（update-host `3f57a483…` / provider `d96ea9a4…`）；0x80280400=直呼句柄错误非环境证据
- **修复方向**（转产品团队）：产品内 CreateProcess 启动（UseShellExecute=false）+ 清 MOTW，或上签名
- **core test 已安装**（VeloPack per-user 装 %LOCALAPPDATA%\ReachFlowCoreTest + HKCU 卸载键 + 快捷方式）→ 涟漪"算你 PASS 了"

## 记忆入库（08-28）✅

- 6 条：拓扑、164链路、ReachFlow现状、Sagitta原则、pwsh教训、codex规范

## 服务器 signer 审计 ✅

- 确认 go-attestation v0.5.1 原版，无偏差

## preset.yml v0 + codex-model-policy.md ✅

- 工作原则 + 项目管理 + 演进路径；动态档位文件（preset 引用）

## @sagitta/auto-advance v0.1.1 ✅

- 自主推进插件（idle 300s → 注入提示词 →【停止自主推进】协议 → 悬浮球+任务面板 v1）

## 164 课题组服务器链路 ✅

- local→macmini→164 ProxyJump（密钥+config 就位）
- macmini 直连（本机公钥已入 authorized_keys）

## 旧 Notes 迁移内容（已并入 TASKS.md v1 §4 速查 / 记忆库）

- 高并发规则（≤3，主线阻塞推支线）
- codex 模型档位（luna/terra/sol/DSE）
- 会话开场协议（recall 四流）
- 自持部署方向（B）
- ReachFlow 安装包未解决（N1）
- 记忆备份迁移（pending-memories 7 条全在库）
- 本地 codex CLI 0.149.1 / Mac Codex App gpt-5.3-codex-spark