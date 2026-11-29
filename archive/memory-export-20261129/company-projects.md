# 记忆导出：company-projects（53 条）

> 导出时间：2026-11-29T06:02:57.058Z　来源：sagitta-memory Worker v1.6.0 / D1

> 本文件由 `memory-export-20261129.jsonl` 自动生成，原样保留字段，未做任何改写。


---

## 域：`(无域)`（8 条）


### `97cb2f34-098a-43d5-b339-c975580a2bd4`

类型 `project` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-08-26T04:19:17.576Z` · `pinned`


**适用边界**：涉及 ReachFlow 产品/节奏/情报纪律时


**ReachFlow（公司独立 AI 产品）= 存量客户激活**：已有客户/CRM/Excel → AI 重调查 → 找出值得跟进的人 → 生成触达策略（Next Best Action）→ Email/WhatsApp 执行 → 回流结果。与 TradeFlow（CRM 主系统）明确区分。产品节奏：8/28 演示（证明商业闭环）、8/31 Pilot（证明可售卖交付）；原则=范围可窄（60-70 分）、核心可靠性不能低（接近 90 分）。客户情报铁则：证据可复核、无证据保守降级、商业数据 0 命中 ≠ 客户无需求、主体匹配与业务匹配分开。


### `de580952-d840-4c38-8be4-53af74f7bdb1`

类型 `timeline` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-08-26T04:27:54.394Z`


**适用边界**：涉及 ReachFlow 阶段1/2 推进时


**ReachFlow Windows 分发链路阶段推进（2026-08-26）**：交付包 `ReachFlow-Windows-Distribution-SSH-Only-Overlay-20260826.zip` 已解压到 `D:\workspace\ReachFlow-overlay-20260826\`。设计=SSH-Only 受限发布：服务器侧已就绪（root 发布器/1GiB 接收器/spool + `reachflow-release` 受限账号已装 xdk-notebook 公钥）；Windows 端缺 `.env` 实值（SSH host/port/product/channel UUID/签名证书 thumbprint）——需要服务器管理员给回。阶段1=build-windows-core-distribution.ps1（test/release 双包）；阶段2=publish-windows-core-over-ssh.ps1（DryRun→scp -O 传 ZIP→固定发布命令 sudo -n reachflow-core-catalog-publish）。**约束：不碰管理员权限，只用受限 SSH 发布通道。**


### `e3ae80bf-ef1f-422f-b928-ffd223cd2bec`

类型 `project` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-08-26T04:53:18.981Z` · `pinned`


**适用边界**：涉及 ReachFlow 阶段1/2 构建目录/overlay 合并时


**ReachFlow 阶段1 构建基准位置（2026-08-26 关键路径）**：新 SSH-Only overlay 的设计是"解压到已有 `ReachFlow-Windows-Minimal-Distribution-Core-20260823` 根目录覆盖同名文件再构建"。该基准目录实际位于 `D:\workspace\zhiyutech\extracted\ReachFlow-Windows-Minimal-Distribution-Core-20260823\`（不是 workspace 顶层！codex 侦察时在顶层搜 `ReachFlow-Windows-*` 漏掉了它）。已于 2026-08-26 将 overlay 合并进基准目录（新增 onboarding_core/server/tpm-attestation，scripts 升级为含 publish-windows-core-over-ssh.ps1 的新版）。构建输出到该目录 `out\windows-core-distribution\{test,release}\`。**教训：搜目录不要只搜顶层，zip 提取的旧树可能藏在深层。**


### `84007b24-7197-45bb-8613-9c6a51145e7d`

类型 `timeline` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-08-26T05:07:42.990Z`


**适用边界**：涉及 ReachFlow 阶段1 构建/证书/工具链时


**ReachFlow 阶段1 构建工具链就绪（2026-08-26）**：dotnet 8.0.424 ✅ / rustc 1.98.0 (MSVC) ✅ / Go 1.26.7（winget 新装）✅ / Velopack vpk 1.2.0 ✅ / PowerShell 7.6.5（winget 新装，超时后完成）✅ / VS2022 Build Tools Desktop C++ ✅ / signtool ✅ / scp.exe -O ✅。**唯一剩余硬阻塞：Authenticode 签名证书**（CurrentUser\My 无任何代码签名证书、CurrentUser\Root 无测试根）——构建脚本在签名后强制 signtool verify，失败即停止。证书决策待涟漪：测试 PFX（+测试根装 CurrentUser\Root）或生产证书。另一待办项 PRODUCT_ID（构建 release-compatible 需要真实 distribution product UUID）。


### `3d706fe4-e37a-4ab7-a149-093ef38c1092`

类型 `timeline` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-08-26T05:16:44.126Z`


**适用边界**：涉及 ReachFlow 阶段1 签名/证书状态时


**ReachFlow 测试签名证书已自签就绪（2026-08-26）**：涟漪确认"现在都是测试用模拟证书"后，本机已生成自签 CodeSigning 测试证书（CN=ReachFlow Test CodeSigning 2026，thumbprint 25B799D34CF83E79FD7A06315FE22241A93F6821）并装 CurrentUser\My；测试根已显式装 CurrentUser\Root（sigtool verify /pa 可过，README 测试签名要求满足）。.env 的 REACHFLOW_ONBOARDING_CORE_SIGNING_CERT_THUMBPRINT 可直接填此 thumbprint。**结论：证书不再阻塞阶段1**；剩余真值：product UUID（构建 release-compatible 必须）+ channel UUID + SSH host（涟漪去服务器确认中）。


### `07cfe5b5-b28d-4ac0-9e46-f6894df76c54`

类型 `timeline` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-08-26T05:31:03.701Z` · `pinned`


**适用边界**：ReachFlow 阶段2 发布/通道状态时


**ReachFlow 阶段2 真值全确认（2026-08-26 13:20 本地）**：涟漪从服务器确认并给出——SSH 端点 `47.100.101.8:22`（受限账号 `reachflow-release`，本机 id_ed25519 已验证指纹匹配且连通 OK，服务器强制命令提示"This release key is restricted to candidate upload and catalog publication"）；staging root `/srv/reachflow/core-incoming`。admin（8443 隧道，admin@47.100.101.8 同一 id_ed25519 可登录）确认两个 UUID：**product `abb4ca71-ead2-455f-a391-620418dc99b9`（code=test）+ channel `40bd4570-e989-423c-9b7a-7c30c67710ad`（code=test）**，均为 ACTIVE、今晨涟漪创建。测试签名证书已自签（thumbprint 25B799D34CF83E79FD7A06315FE22241A93F6821，根已入 CurrentUser\Root）。`.env` 已写入构建基准 `zhiyutech\extracted\ReachFlow-Windows-Minimal-Distribution-Core-20260823\.env`（全字段就绪）。**硬纪律：admin 隧道已按涟漪指示关闭，此后只用受限账号通道。**Celis 同时全量落地（3545 文件/94.6MB，personas 3172/3172 逐一核对）。


### `693dd13d-f662-412b-9267-a52f25ef976b`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-08-26T05:34:41.409Z` · `pinned`


**适用边界**：涉及 ReachFlow 阶段2 发布/隧道/admin 时


**ReachFlow admin 退役决定（2026-08-26，涟漪 explicit）**：涟漪指示"先用 admin 登录确认我创建的两个 uuid，然后就不再用 admin"。已执行：admin SSH（admin@47.100.101.8，8443 隧道）确认了 product `abb4ca71-ead2-455f-a391-620418dc99b9`（code=test，ACTIVE）+ channel `40bd4570-e989-423c-9b7a-7c30c67710ad`（code=test，ACTIVE）后，**8443 隧道已关闭**。此后 ReachFlow 阶段2 只走受限账号 `reachflow-release@47.100.101.8:22`（本机 id_ed25519 已验证指纹匹配，仅限 legacy SCP 接收 + 固定发布命令，无 shell/无转发）。**下次会话：绝不再开 admin 隧道**——UUID 已在 .env，发布走 publish-windows-core-over-ssh.ps1 + 受限账号。


### `871ae134-95f3-4a9f-94da-8ae0609ff6fb`

类型 `timeline` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-08-26T06:18:25.260Z` · `pinned`


**ReachFlow 阶段1 构建完成（2026-08-26，codex 执行）**：`ReachFlow-Windows-Minimal-Distribution-Core-20260823` 基准目录内 `build-windows-core-distribution.ps1 -PackageKind Both -Version 0.2.0-ci.1` 全流程通过（第二次构建；首轮因 `%LOCALAPPDATA%\CustomerOutreach\device-state.bin` 旧 DPAPI 状态文件触发 deny_unknown_fields 失败——环境残留非代码缺陷，已字节级备份到 `D:\workspace\zhiyutech\state-backup-20260826\` 后重跑）。双包齐全：test（channel=test-win-x64）+ release（channel=staging-win-x64），各 4 工件（Bootstrap/OnboardingCore/Setup.exe/full.nupkg），8/8 SHA-256 独立复核与 candidate-manifest.json 一致。build-report.json 记录 tpmRequired=true、TUF root sha 895ed605...。smoke 硬门禁通过（payloadSmoke passed ×2、update host status activated=false、signtool verify errors=0 ×2）。**注意**：vpk Setup.exe/nupkg 未签名（设计如此，仅 ONBOARDING_CORE 签名，README 允许）；构建日志 `D:\workspace\zhiyutech\ReachFlow-build-0.2.0-ci.1.log`；验证脚本 `verify-reachflow-phase1.ps1` 留档。产物根：`out\windows-core-distribution\`。


---

## 域：`company-projects/reachflow`（1 条）


### `891a659a-2340-40c4-a2ff-8ffa2bdb735e`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T08:18:20.741Z`


**适用边界**：涉及 ReachFlow 安装/卸载/产品化时


**标签**：`reachflow` `uninstall` `velopack` `ncrypt` `tpm`


ReachFlow P0 干净卸载完成（2026-08-30，涟漪拍板"做"后 codex 全链实现）：方案 exp/reachflow-p0-clean-uninstall-plan.md + 实现（update_host/src/cleanup.rs 592 行 + main.rs Velopack 1.2.0 on_before_uninstall_fast_callback + Cargo.toml ToolHelp），build release/debug 过、9/9 单测过。关键点：Velopack 钩子 30s 超时+强制 exit(0)+catch_unwind；TPM AK 用 NCrypt（EnumKeys 前缀 ReachFlow-TPM- → DeleteKey，NTE_NO_MORE_ITEMS=0x8009_0026u32 as i32）；目录清理幂等+清只读+退避≤3 次+不跟随符号链接；进程停止需 PROCESS_QUERY_LIMITED_INFORMATION。遗留：真实卸载 QA 未跑、源码非 git 无法 commit（待涟漪定）、lib 测试基线 #[cfg(unix)] 缺陷。P1/P2=缓。


---

## 域：`company-projects/reachflow/activation`（1 条）


### `547abf0a-86c2-4ba2-92b6-344788bff360`

类型 `judgment` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `verified` · 创建 `2026-08-28T16:16:22.900Z`


**标签**：`reachflow` `80280084` `motw` `shell-execute` `activation`


ReachFlow 0x80280084 结案（2026-08-28）：真凶是"双击从网络下载的带 MOTW 的 bootstrap"（ShellExecute 路径触发 Windows 对未签名下载文件的保护机制 → 影响进程链对 TPM/NCrypt 的访问）。决定性证据：同一 handoff 30cf6ba5 同一 bootstrap 文件，用户双击 FAIL 80280084，脚本 Start-Process 启动 PASS（ActivateCredentialWithEK=PASS exit 0）。历史全部现象统一：服务器 4 次洗清、直跑/脚本全 PASS、双击必 FAIL。修复方向：客户端安装器内部用 CreateProcess 启动 + 下载后清 MOTW，或真分发前上签名。


---

## 域：`company-projects/reachflow/activation-motw`（1 条）


### `d96422a0-0ffe-490c-9ce1-36c96c8cabbc`

类型 `judgment` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `corroborated` · 创建 `2026-08-29T04:43:37.186Z`


**标签**：`reachflow` `motw` `80280084` `ak-rotation` `mitigation` `experiment`


ReachFlow MOTW 缓解实验失败（2026-08-29）：activate-diag 探针三臂对照（A 无 MOTW 直跑 / B 加 MOTW ShellExecute / C 清 MOTW 后 ShellExecute）无法裁决——A 基线（无 MOTW）当天就 FAIL 80280084，探针读到的 AK blob 1672B vs 昨晚真实链 1254B，推断昨晚 30cf6ba5 激活成功后机器 AK/TPM 状态已变化（可能轮换），旧服务器 credential 与当前 AK 失配。结论：MOTW 假设未被推翻（最强证据仍是 8-28 晚同一 30cf6ba5 码双击 FAIL vs 脚本启动 PASS 的干净对照），但本机缓解实验需要先恢复干净的 A 基线（新激活码 + 确认 AK 未变）才能继续。缓解手段兜底：Unblock-File 清 MOTW + Add-MpPreference 精确文件排除。


---

## 域：`company-projects/reachflow/architecture-review`（1 条）


### `cb130244-ff55-48a1-b40b-7f303337435f`

类型 `judgment` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-06T11:48:10.721Z`


**标签**：`reachflow` `architecture-review` `tuf` `activation` `catalog` `A-level` `productization`


ReachFlow 分发链路架构级审查结论（2026-09-06，codex 0056db79 产出，报告 D:\workspace\exp\reachflow-architecture-review-20260906.md，47KB）：判定=作为实验最小分发内核可继续；作为正式产品当前不可规模化；作为多产品公共底座不成立。6 个 A 级根本问题：①TUF repository identity 不稳定（root 重建=存量客户端整体失去更新，单 key threshold1 非生产形态）；②Velopack feed/TUF targets/catalog artifact UUID 无统一对象映射（线上 targets 是 channels/<uuid>/artifacts/<uuid>，客户端要 releases.<channel>.json，404）；③初始 Setup 无独立可验证签名（install-initial 信任 download plan 自身 hash，非独立信任根）；④TUF signer/私钥托管在交付物外（delivery 目录无服务端源码，catalog READY 不证明 TUF 生成）；⑤激活门把授权/更新/运行绑成单一不可恢复前置（update/run/install 全要 is_activated）；⑥状态/TUF/清理无 product/channel 命名空间（全用 %LOCALAPPDATA%\CustomerOutreach，多 channel 互踩）。9 个 B 级（TPM 激活过度复杂缺 lifecycle、边界过厚、代码/产物/文档 drift、签名 SmartScreen 迁移路径、manifest 自证、发布 key 任意 UUID、full/delta 无回滚闭环、cleanup best-effort+共享路径、企业批量/换机/离线无路径）。做得对：handoff 匿名管道、SPKI pin、feed 二次对照、SSH forced command 边界、cleanup 白名单等。最优先决策建议：冻结"更新信任域 vs 产品授权域"分离——TUF/签名管内容可信，账号/license 管可用性，TPM 作可配置设备保证而非总开关。对当前计划：逐步逼近最小闭环的方法对，但契约（root/feed/signer/state namespace/签名产物）未冻结前回归通过≠可产品化。涟漪需要据此决定：是否按"契约最小"重构后再产品化，或先只当实验链诊断。


---

## 域：`company-projects/reachflow/distribution/windows-build`（2 条）


### `8cb40bc5-b8ed-461c-9e5e-b0a6682b7211`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-06T10:24:40.246Z`


**标签**：`reachflow` `windows-build` `source-tree` `git` `p0-cleanup`


ReachFlow Windows 分发源码拓扑（2026-09-06 核实）：真正的"活目录"是 D:\workspace\zhiyutech\extracted\ReachFlow-Windows-Minimal-Distribution-Core-20260823（非 git、含完整 .env 全部发布键、构建产物 0.2.0-ci.4.3.2 在 out\windows-core-distribution\、P0 cleanup.rs + main.rs Velopack hook 接线 08-30 改动只在这里）。D:\workspace\sagitta-audit\bundle-clone 是 08-28 的 git 审计快照（无 cleanup.rs、main.rs 停在 08-28 12:39），用作审计对照非活源。D:\workspace\zhiyutech\delivery 是服务端 Java 交付工程（api/server/tpm-attestation 等）。后果：P0 改动游离于 git 之外无法 commit，活目录本身也无版本管理——源码回仓库问题待涟漪决策（此前 08-30 P0 报告已记录）。回归/安装测试相关的现存靶子：本机 %LOCALAPPDATA% 有 ReachFlowCoreTest 安装残留 + CustomerOutreach（device-state.bin）+ HKCU 卸载键 "ReachFlow Core test"。


### `52e6263c-84a5-46f5-a9b4-1c5e2498750c`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-07T03:53:47.822Z`


**标签**：`reachflow` `uninstall` `regression` `tpm-keys` `cleanup` `script`


ReachFlow uninstall 回归脚本交付（2026-09-07）：uninstall-regression.ps1（exp/ + 活目录 scripts/ 各一份）。功能：-Uninstall 调 Velopack Update.exe --uninstall（-Silent 静默）；-Check 检查 8 类残留。实测 -Check（只读）检出本机 ci.4.5 残留 8 项：安装根 ReachFlowCoreTest、CustomerOutreach、TEMP\ReachFlow、HKCU 卸载键、桌面+开始菜单快捷方式 ×2、**3 个 ReachFlow-TPM-* NCrypt key**（新发现，此前从未检出——验证 P0 cleanup hook 删除目标确实存在）。ci.4.5 无 P0 hook 卸载不会清这些。TPM NCrypt 枚举踩 0x80090026 字面量溢出陷阱（C# Add-Type 同 Rust 教训），用 unchecked((int)0x80090026) 修。真正 -Uninstall 是破坏性操作，未擅自执行。


---

## 域：`company-projects/reachflow/installer-mechanism`（1 条）


### `bb621fe9-7ef5-4873-8635-a254cb386399`

类型 `judgment` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `verified` · 创建 `2026-08-29T04:43:22.139Z`


**标签**：`reachflow` `velopack` `installer` `registry` `uninstall` `install-dir`


ReachFlow 安装机制坐实（2026-08-29 codex 代码级调研）：混合架构——Velopack（Squirrel 系）做安装壳 + ReachFlow 自研链（bootstrapper/onboarding_core/update_host 负责鉴权、下载、激活、TUF 更新源）。安装不是"exe 目录绿色版"：per-user 安装到 %LOCALAPPDATA%\{packId}\（ReachFlowCoreTest/ReachFlowCore），Velopack Setup 写 HKCU\Uninstall 注册表卸载键、创建桌面/开始菜单快捷方式、自带 GUI 安装器与 --uninstall 卸载入口；ReachFlow 自有 Rust 代码未碰注册表（无 winreg/HKCU/HKLM，main.rs:35 HostCommand 无 Uninstall，Cargo.toml:32 依赖 Velopack）。安装目录当前不可选（vpk --installto 支持但主链 main.rs:176 启动 Setup 未传参）；卸载只清 Velopack 部分，CustomerOutreach 状态目录/TPM/日志不会被自定义清理。产品化待办：安装目录选择 + 自定义卸载清理。


---

## 域：`company-projects/reachflow/installer-plan`（3 条）


### `d3cbfdcb-7992-4d11-895c-18817577195a`

类型 `decision` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-29T05:03:39.787Z`


**适用边界**：涟漪复盘安装产品化决策时


**标签**：`reachflow` `installer` `plan` `P0` `P1` `P2` `velopack` `uninstall`


ReachFlow 安装产品化方案（2026-08-29 codex 产出，文档 D:\workspace\exp\reachflow-installer-plan.md，供涟漪复盘）：分级 P0（干净卸载=Velopack uninstall hook + %LOCALAPPDATA%\CustomerOutreach 状态目录 + TPM ReachFlow-TPM-* AK（NCryptDeleteKey）+ %TEMP%\ReachFlow\logs 日志，3-5 人日）/ P1（per-user 安装目录选择=onboarding_core 轻量目录页 + update-host main.rs:176 传 --installto，4-7 人日）/ P2（统一安装向导 7-12 人日）。关键决策建议：本版坚持 per-user 模型（不切 Program Files）、CustomerOutreach 状态根不跟随安装目录、不另造平行卸载器（统一 Velopack uninstall + hook）、签名为独立发布门（与 MOTW 分开处理）。改动点都在既有证据行号：main.rs:35-60 HostCommand / :63 VelopackApp / :166-179 Setup 启动 / state.rs:37-64 TPM key / onboarding_core/Program.cs:56-63。


### `32dd5373-2de0-496e-adb5-383b0e6b8a41`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-06T10:23:30.765Z`


**标签**：`reachflow` `installer` `universal-package` `regression` `velopack` `signing` `decision`


通用产品安装包方向定稿（2026-09-06 涟漪拍板，三步走）：涟漪原话"与其说 reachflow 不如说现在我们其实是在做一个通用的产品安装包…只有把这个最简单的安装包跑通我们才能上真正的 reachflow"。①第一步=确保安装包全流程回归可用：上传→下载→自签签名下正确安装/测试/更新 + 提供 uninstall 脚本每次测后清全部残留避免污染（该回归当前未搞定）；②第二步=给安装过程加可视化 GUI 界面；③之后才上真正的 ReachFlow（其 TPM 激活/鉴权/TUF 复杂链是入住者不是起点）。执行决策（问询确认）：载体=现有源码外壳做最贴近 ReachFlow 的内核但不加载其业务逻辑（bundle-clone/extracted 活目录）；分发源=直上真服务器 delivery.zhiyutech.net 链；技术=沿用 Velopack 1.2.0 自带 GUI+少量定制；通用性=先不特意抽象。涟漪授权自主推进第一步（他不在时自行跑部署/上传/下载/激活，有问题再找他）。关键资产已坐实：自签证书 ReachFlow Test CodeSigning 2026（thumbprint 25B799D…，CurrentUser\My+Root 测试根）就位、活目录 .env 完整（extracted\ReachFlow-Windows-Minimal-Distribution-Core-20260823）、产物停在 0.2.0-ci.4.3.2、P0 cleanup.rs 已实现未 QA。


### `8ecf73d8-8d23-45e1-b0e2-0b7dc917bb8d`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-06T11:29:12.508Z`


**标签**：`reachflow` `installer` `roadmap` `universal-package` `architecture-review`


通用产品安装包推进路线图（2026-09-06 涟漪明确排序，前提=架构审查大流程无根本问题）：①先跑通回归闭环（上传→下载→自签签名安装→更新→卸载，当前执行中）；②加 uninstall 全清；③可选安装路径（Velopack --installto，对应旧方案 P1）；④简单可视化（涟漪原话"最简单的可视化进度条给一个反馈就可以了"——不是完整向导，是最小反馈 UI）；⑤确保稳定性；⑥稳定后才上线真实 ReachFlow。涟漪核心担忧：整套分发流程是 vibe coding 搭出来的，怕"整个流程本身设计就有问题"——已派独立 codex 做架构级审查（0056db79，A/B/C 分级输出）验证大流程，审查通过前不急于产品化。签名理解已对齐：本地构建机=正式分发同一条流水线（编译→签名→打包→上传→校验→安装→更新），生产差异仅三参数：证书（自签→商业 CA）、product/channel（test→正式）、签名机位置（本机→CI）；签名流程本身生产一字不改。正式链路同样要签名，自签只是测试期临时信任手段。


---

## 域：`company-projects/reachflow/panel-automation`（1 条）


### `82740f7f-a2ca-48b9-9f21-dfaa74d71d37`

类型 `judgment` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-06T11:52:33.657Z`


**标签**：`reachflow` `panel-automation` `admin-api` `activation-code` `scriptable` `recon`


ReachFlow 面板自动化侦察结论（2026-09-06，codex 70c2b116，报告 exp\reachflow-panel-automation-recon-20260906.md）：当前可见 v5 服务端（Java Spring Boot 4.1 + OpenAPI Generator，Vite+原生 TS 前端，快照在 extracted\v5\分发链路-windows-stage12-dpop-handoff-20260824\source）中，面板动作=HTTP REST 调用，发布/生成激活码/按码取下载 URL 均可由 PowerShell/curl/Node 脚本化，浏览器非必需。但关键断层：①43 字符 installer-handoff（secret+bindingContext）不是 v5 API 的契约——当前服务公开 29 字符五组五位激活码 + POST /api/v1/activation-downloads；②artifact contract 断层：新版客户端 publisher 用四个 artifactRole，v5 schema 用 artifactType=FULL|DELTA。服务端认证=OAuth2 Resource Server JWT；admin 面板通道=SSH loopback proxy proof（DISTRIBUTION_ADMIN_PROXY_SECRET），非应用内账号。已存在可复用脚本：delivery upload-scripts/publish-api.sh / publish-api-v5.sh / full-chain.sh / resume-45.sh（停在 DRAFT+VERIFIED，ready/promote/activation 仍是人工步）。建议形态=薄 PowerShell orchestrator（publish-reachflow.ps1）串起已有 SSH 上传器+服务器 root publisher，不在客户端携带 publisher token；-DryRun/-PublishOnly/-IssueActivationCode/-DownloadBootstrap 显式开关；幂等 key 稳定派生；code/signed URL 只进受控输出。障碍：handoff contract 断层（需同版本 OpenAPI/controller）、artifact 版本对齐、异步 VERIFIED 轮询、乐观锁 ETag、对象存储 multipart、TUF 分支 trusted-publications。对涟漪的直接回答：发布+激活码(29字符)+下载可自动化；43字符 installer handoff 需先确认生产服务版本/补 API。真机验证清单未执行（只读）。


---

## 域：`company-projects/sagitta-agent`（1 条）


### `c523105f-37e3-48b6-af75-d3d7d9ef8204`

类型 `decision` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `corroborated` · 创建 `2026-08-29T06:51:07.538Z`


**适用边界**：sagitta-agent 工程推进中


**标签**：`sagitta-agent` `monorepo` `self-bootstrap` `manager-plugin` `updater-v2`


sagitta-agent 单仓库自举工程（涟漪 2026-08-29 拍板为主线）：仓库 https://github.com/PureDimension/sagitta-agent，收三个插件（memory/auto-advance/updater）+ preset + Sagitta 自需但 DSH 天然没有的组件。架构要点：①不自动部署 Worker（GitHub Actions 无法替他人配 CF 凭据）→ 仓库内放参考环境+脚本；②install.ps1：无 DSH 拉 DSH、有 DSH 则装 updater 自启动；③管理插件统一持有 3 API（worker API + 2 D1 访问 API），注册 DSH 插件配置页（schemastery Schema + settings 服务，已证实 dsh-client-ui-settings-plugins 存在），memory/task 从管理插件读 API；④updater 开机：查更新（含 preset）→ 有 API 则更新 CF Worker → 无则配置页输入+保存并重启 → 默认 preset=sagitta。已坐实：DSH 插件配置页真实存在、Schema 机制 schemastery、updater 现有 git fetch+ff-only 可升级复用。


---

## 域：`company-projects/sagitta-agent/execution`（1 条）


### `5c3e368b-5700-48b2-ab1b-98c7c7a6b5a3`

类型 `timeline` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `corroborated` · 创建 `2026-08-29T07:09:35.198Z`


**标签**：`sagitta-agent` `execution` `monorepo` `parallel`


sagitta-agent 工程执行阶段启动（2026-08-29）：设计文档 `D:\workspace\exp\sagitta-agent-design.md`（666 行）落盘，本地骨架 `D:\workspace\sagitta-agent\`（git init main，plugins/{manager,memory,auto-advance,updater}/ + presets/sagitta/ + worker/ + scripts/ + docs/ + tests/）已建。三线并行派 codex：pwsh-3=manager 插件（settings 注册 + secret schema + 保存并重启适配器）、pwsh-4=updater v2（开机编排：git 更新→preset 同步→有 API 则直传 Worker→无则引导配置）、pwsh-5=安装脚本（install.ps1 幂等 + set-default-preset.mjs + sync-preset.ps1 + deploy-worker.ps1 + install-dsh.ps1 + verify-install.ps1 + preset/worker 素材迁移）。之前已完成：悬浮窗"待处理需求"区块 v0.1.7（TASKS §2 checkbox 置顶显示）+ 副本同步；DSH 机制坐实（preset=<DSH_HOME>/.agent-presets/<id>/agent.cordis.yml、settings 统一命名空间、插件配置页真实存在）。唯一外部硬依赖：GitHub 建空仓库 PureDimension/sagitta-agent（涟漪操作）→ 本地 push 后闭环。本机 git 身份 PureDimension 已对齐。


---

## 域：`projects/meteora-softreg`（4 条）


### `76912e48-1954-4eda-bfc2-8f77731cd00b`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T08:04:30.570Z`


**适用边界**：用脚本生成 Word 文档并需满足页数/每页行数硬指标时（软著、投标、报告等）


**标签**：`软著` `docx` `Word` `行距标定` `页数` `node-docx`


## 软著文档页数标定（2026-09-13 实测，MeteoRA/PoLoRA 软著材料）

**问题**：用 node `docx` 库生成源程序文档，设定 `spacing.line=270`(13.5pt) `lineRule=EXACT`、Consolas 9pt、Letter+1138twips 上下边距（可用高 678pt），理论每页装 50 行 → 实际 **Word 统计仅 ~34 行/页**，4000 行文档变成 141 页（要求 80 页、每页 ≥50 行）。

**根因**：Word 实际行高 ≠ 设定的 exact 行距（实测约 1.45–2.2 倍），且并非文档网格（docGrid）导致——去网格实验页数不变。**必须实测标定，不能按 pt 换算**。

**实测每页容量（同页面设置，Consolas 9pt，含页眉）**：
- line=270 (13.5pt) → ~34 行/页 ❌
- line=216 (10.8pt) → ~51 行/页（几乎无余量，危险）
- line=192 (9.6pt) → **~67 行/页**（对 50 行/页有 34% 余量）✅

**落定配置**：`line=192 twips, lineRule=EXACT, Consolas 9pt, 每 50 行硬插 PageBreak`，并后处理 XML 去掉 `<w:docGrid>` + 所有段落加 `<w:snapToGrid w:val="0"/>`（中文 Word 默认「对齐到网格」会把行距吸附到 18pt 网格倍数）。结果：PoLoRA/MeteoRA 源程序文档均 **Word 统计 80 页整、每页 53.7 行** ✓

**Word 统计口径要点**：
- `ComputeStatistics(1)`(lines) 按**渲染行**计数，长中文段落折行会算多行 → 正文文档每页行数远高于段落数
- 12pt 宋体 + exact 240 twips + 首行缩进 2 字符 ⇒ 每页约 50 渲染行 ⇒ 软著"每页 ≥30 行"的正文要求天然满足
- `ComputeStatistics(2)` = 页数；统计包含页眉行，算正文行数要用 `(lines - pages) / pages`

**工具（可复用）**：
- `work/softreg_docs/gen_source_docx.js`（源程序文档生成器，已内置标定参数+去网格）
- `work/softreg_docs/measure_docx.ps1`（Word COM 只读统计页数/行数，带超时保护+自动清理 WINWORD 进程）
- `work/softreg_docs/exp_linefit.js`、`exp_body.js`（行距/正文版式标定实验）

**坑**：本机 Word COM 生成 4000 行文档会卡死（CPU 300s+）→ 生成一律用 node+docx，Word 只用于只读统计校验；`pwsh -File script.ps1 -Paths a,b` 会把数组当单个字符串，需用 `& script.ps1 -Paths @(a,b)`。


### `c98d27b8-c6f0-4aac-89c0-3f066743317d`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T08:13:45.472Z`


**适用边界**：用 Word COM 自动化生成 docx 后需要校验页数/每页行数时（软著/报告类硬指标）


**标签**：`软著` `docx` `Word-COM` `分页符` `页数` `修复脚本`


## Word COM 生成 docx 的「段落级分页」陷阱与修复（2026-09-13 实战）

codex 用 PowerShell + Word COM 生成 MeteoRA 软著设计说明（内容质量很好：8,679 中文字、零套话、标识符密度 65/千字、7 图全有说明），但产出的文档是 **593 页、每页仅 2.1 行**（软著要求每页 ≥30 行）。

**根因（XML 诊断）**：`document.xml` 里有 **592 个 `<w:br w:type="page"/>`**，段落总数 1192 = 600 个正文段 + **592 个"只含分页符"的空段落**。即脚本把"每个段落"当成一页插入分页符（页面级分页误写成段落级）。字体（Microsoft YaHei UI 10.5pt）、行距（w:line=300 exact）、图片尺寸（6.53×3.63 inch）其实都正常——问题 100% 在分页符。

**修复（两步，脚本化）**：
1. 删除「含 `<w:br w:type="page"/>` 且不含任何 `<w:t>` 文本」的整个空段落（有正文却带分页符的段落只删分页符、保留内容）→ 593 页立刻变 13 页、每页 48.8 行。
2. 页数仍差 2 页（要求 ≥15）时，用行距调节而非改内容：把 `<w:spacing w:line="N">` 全局改写（line 300→336/360/384）→ 实测 **336→15 页/42.3 行、360→16 页/39.7 行、384→17 页/37.4 行**（每页行数仍 ≥30）。选 360 留余量。

**工具**：`work/softreg_docs/fix_pagebreaks.js`（参数 `--line-twips N`；同时输出去除段落数/剩余分页符/改写行距数）。

**诊断要点**：遇到"页数异常巨大但内容不多"，先数 `<w:br w:type="page"/>` 与段落总数是否符合 `正文段 + 分页空段 = 总段`，而不是先怀疑行距/字号。

**合规边界**：软著禁止的是「硬件的安装组装说明」，软件部署说明（运行依赖/安装步骤/文件组织）不违规——审计关键词不要把"安装步骤"一刀切（我已按此修正 audit_docx.js 的禁用词表）。


### `51198f87-f1b3-492c-b21b-aed7ad6e8ea3`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T08:34:08.796Z`


**适用边界**：用 PowerShell/Word COM 脚本批量生成 Word 文档，或发现生成的文档内容明显缺失时


**标签**：`软著` `PowerShell` `嵌套数组` `Word-COM` `内容丢失` `node-docx` `兜底方案`


## PowerShell 嵌套数组被展平导致 Word 文档内容丢失（2026-09-13 MeteoRA 实战）

**现象**：codex 的 `generate_materials.ps1`（Word COM 生成设计说明）原本能产出 600 段落/8,679 中文字的文档，改版后同一脚本产出的文档只剩 **40 段落 / 662 中文字 / 24 个文本节点**（document.xml 从 681KB 掉到 36KB），但 7 张图、16 个分页符仍在——**16 个分页符恰好对应脚本里的 17 个页面标记**。

**根因**：脚本把正文写成
```powershell
$pages = @(
    @('第 1 页内容...'),
    @('第 2 页内容...'),
    ...
)
```
PowerShell 在 `@($pages)` 语境下会把**嵌套数组展平**，作者于是加了一段补丁：用 17 个首行标记 `[Array]::IndexOf($flatPages, $pageMarkers[$m])` 定位、再取相邻标记之间的范围重建页列表——**这段补丁取范围出错**，每页只写入了 1–2 行。注意：**内容一直完好地留在脚本里**（脚本内 10,405 中文字、727 条字符串），只是没写进文档。

**诊断要点（重要）**：
- `docProps/app.xml` 内嵌统计**不可信**：损坏文档显示 `Pages=6 / Paragraphs=2 / Lines=9`，而 Word 实测是 17 页/40 段落；正常文档也显示 `Words=566 / Lines=26`。**判断内容是否缺失，要直接数 `document.xml` 里的 `<w:t>` 节点数与文本长度，或跑 audit 脚本**，不要只信 app.xml。
- 症状识别：页数正常但"每页行数"极低（如 3.3 行/页、1.9 行/页）通常意味着内容没写进去，而不是版式问题。

**可靠修复方案（已落地）**：绕开 Word COM，直接用 node 解析 ps1 里的 17 个 `@('...','...')` 页面数组（正则 `@\((.*)\)` 逐行 + `'((?:[^']|'')*)'` 取字符串，`''` 反转义为 `'`），再用已标定版式（12pt 宋体、exact 240 twips、去 docGrid + snapToGrid=0、每页硬分页）重建 docx。脚本 `work/softreg_docs/extract_design_doc.js`，产出实测 **17 页 / 每页 40.6 行 / 607 段落 / 7 图 / 11,170 中文字**（vs 损坏版 40 段落/662 字）。

**通用教训**：PowerShell 处理嵌套数组请显式用 `,[array]` 或 `List[object]` 构造，或干脆别用嵌套数组；对"脚本内嵌文案 + Word COM 输出"的生成器，保留一份能直接从脚本内容重建文档的 node 路径，作为 Word COM 失败时的兜底。


### `85c049af-f1ad-4553-a7a1-dca03a0f4a68`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T14:05:33.021Z`


**适用边界**：在 164（amax）上跑实验、或写软著申请表硬件环境字段时


**标签**：`164` `amax` `H800` `硬件环境` `实测` `记录更正`


## 164 服务器真实配置（2026-09-13 实测，更正此前记录）

- **hostname：`amax`**（即 `ssh school-164` 指向的机器）
- **CPU：2 × AMD EPYC 9654 96-Core**（2 socket × 96 core，共 **192 核**）
- **内存：1,511 GB**（MemTotal 1512 GB）
- **GPU：`nvidia-smi -L` 只有 5 张 —— `5 × NVIDIA H800 PCIe 80GB`**（81,559 MiB/卡），驱动 565.57.01
  - ⚠️ **此前记录为「8 × H800」是错的**（可能来自更早时点的另一台机器或早期摘要），**已更正** `work/softreg_docs/ENV-FACTS-20260913.md` 与两份软著 `申请表字段建议.md`（8 → 5），并重新打包。
- CUDA：`/usr/local/` 下有 `cuda`、`cuda-12`、`cuda-12.1`、`cuda-12.2`、`cuda-12.6`
- 磁盘：`/data3` 7.0T，已用 6.1T，**剩 547G（92%）**

**GPU 占用约定（共享机器，用前必看 `nvidia-smi`）**：2026-09-13 实测 —— GPU 0 完全空闲（4 MiB / 0%）；GPU 1–3 被 `/home/lmy/miniconda3/envs/dit/bin/python`（3 个进程各占 ~52GB，DiT 任务）占住显存但利用率仅 0–30%；GPU 4 被 `/data0/fwy/.../predict-dllm-length`（18.8GB）占且利用率 94%。**显存被占的卡即便利用率为 0 也不能直接复用**；要做实验基本只能用空闲卡（当时是 GPU 0）。

**教训**：写进正式材料（软著申请表/真值表）的硬件规格必须**当次实测**，不要沿用历史摘要里的数字——本次就因为沿用了"8 卡"的错误记录，导致已交付文档需要返工更正。


---

## 域：`projects/reachflow`（7 条）


### `c55eaa82-cb6d-4006-ae1b-cc5ec3740786`

类型 `project` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-10T06:21:26.623Z`


**标签**：`reachflow` `installer` `tpm` `licensespring` `milestone` `distribution` `update-chain`


ReachFlow 安装包里程碑达成（2026-09-10，Sagitta 全程指挥 codex 并行实施）：完整分发链端到端跑通——激活码→个性化 Bootstrap→OnboardingCore→TPM signing-key 激活→装置绑定→Velopack 安装→host activated。关键决策链：①TPM 激活死锁根因=本机 AMD TPM 芯片在 Windows 下禁 TPM2_ActivateCredential（PCP 0x80280084 / Direct 0x80280400；upstream go-attestation issue #479 佐证为 TPM 个体限制，换颗 TPM 即好；非代码/服务器/库版本问题——v0.6.4 同样失败）②方案转型=弃用学术级远程证明链（AK/EK/creation/ActivateCredential/quote），改用业界生产模式（LicenseSpring TPM Licensing：TPM 内生成 P-256 ECDSA 签名密钥、公钥注册、请求签名验证；绕开被禁命令）——本机验证 PASS 后实施 ③实施=客户端（tpm-attestation signing-key API + update_host reachflow-tpm-sign-v1 + 删旧链 + onboarding 清理保护 ReachFlow-TPM-LS-*）与服务端（delivery 新端点 tpm-key-enrollment-challenges/complete + V60 migration + consistent-snapshot TUF alias）两端并行改造 ④今日目标全达成：安装包完整跑通/uninstall 全清/可改安装路径（activate 前目录选择器→Setup --installto）/GUI（复用 Velopack 内置非静默进度窗口）/更新链四阶段 PASS（ci.5.4→ci.5.6）。教训沉淀：服务端在 delivery（ZhiyuTech），客户端活目录（非 git→已 git 化 c9d1ba6）；发布必须用 combined velopack publisher 且 track=feedChannel 对齐；TUF consistent_snapshot=true 需服务端提供 hash-prefixed target 别名；Velopack --installto 为 per-user 运行时覆盖。


### `8bb5a232-39ad-446d-ac47-aec283655286`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T08:15:00.544Z`


**适用边界**：ReachFlow 测试期分发链路（不走 OSS）或后续切回 OSS 时


**标签**：`reachflow` `LOCAL_DISK` `部署` `OSS` `ArtifactStorageProperties` `里程碑`


## ReachFlow 测试期 LOCAL_DISK 直传部署成功（2026-09-13）

**结果**：服务器 47.100.101.8（admin@）`distribution.service` 成功切换为 LOCAL_DISK provider，测试期不再经 OSS。

**关键修复**：`app-service/.../catalog/storage/ArtifactStorageProperties.java` 原为 `@ConfigurationProperties` record 但**声明了两个构造器**（规范构造器 + 6 参数兼容构造器）→ Spring 构造器绑定无法确定候选 → 启动期 `Failed to instantiate ArtifactStorageProperties: No default constructor found` → ApplicationContext 失败、8081 不监听（编译期无感，只在运行期暴露，上次部署即栽在此）。修复 = 移除多余构造器，commit **`1e4683a` fix: make artifact storage properties bindable**（delivery main）。上一版源码 HEAD `6aa856b` 不含该修复——**部署前务必确认 git archive 的 HEAD 已含修复 commit**。

**部署证据（修复后启动窗口）**：`distribution.service=active`、127.0.0.1:8081 + 8082 LISTEN、`/management/health` status UP、Flyway validated/current=61、`Started DistributionPlatformApplication`、窗口内 `No default constructor / BeanCreation / UnsatisfiedDependency / ERROR` 计数 **0**（历史日志里的旧异常不计入）。nginx 已加 `/api/v1/local-artifact-uploads`（multipart，body limit 512MiB）+ `/artifact-objects/` secure_link 直出（未匹配路径 404；secure_link location 关 access_log 防 bearer query 落日志）。

**端到端证据**：synthetic product/channel/release 的 4 个 artifact 完成 policy → multipart upload → complete → VERIFIED，DB 四行均 `storage_provider=LOCAL_DISK`、SHA-256 一致；服务器文件实际落在 `/srv/reachflow/test-objects/catalog/pending/<uuid>` 与 `.../releases/<release>/artifacts/<uuid>`；公开下载 URL 为 `https://delivery.zhiyutech.net/artifact-objects/...`（**不含 oss-cn-shanghai**），经 nginx 直出 HTTP 200 且下载 SHA-256 与 DB 完全一致。因该 release 的冻结策略不要求 TUF，走的是 non-TUF `deployment/promote` 路径（trusted-publications 返回业务预期的 409 TUF_TRUSTED_PUBLICATION_NOT_REQUIRED）——即验证的是 LOCAL_DISK 的 non-TUF 发布/下载链，而非伪造 TUF publication。

**回滚**（备份标签 `20260913-prelocaldisk-fix`）：停服务 → 恢复 JAR/env/nginx 备份 → 删除 `/etc/systemd/system/distribution.service.d/localdisk.conf` → daemon-reload → nginx -t && reload → 启动 → 复核 SHA-256/8081/health。**回滚时不要自动删 `/srv/reachflow/test-objects` 或那批 synthetic DB 行**，先按 provider 处理，避免旧 OSS 配置把它们误判为 OSS 对象。

**遗留**：①synthetic product/release 与四组 pending/published 对象作为部署证据被保留，需按 provider-aware 流程清理 ②正式环境仍应使用 ALIYUN_OSS，除非先实现按 artifact 路由——不要在同一共享 DB 混用 provider ③本次未做 OSS bucket 侧查询（未把"未查询"当成 bucket 侧证明）④signing secret 由服务器生成、仅写入 env 与 nginx，未落报告。


### `2e5ee809-b869-48bc-b8ef-0fe0223b5a87`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T08:23:52.556Z`


**适用边界**：切换 ReachFlow/delivery 的 artifact storage provider（LOCAL_DISK ↔ ALIYUN_OSS）时


**标签**：`reachflow` `LOCAL_DISK` `OSS` `provider` `handoff-404` `回归阻塞` `教训`


## 全局 provider 切换会使存量 artifact 全部失效（2026-09-13 实证阻塞回归测试）

**现象**：把服务器 `DISTRIBUTION_CATALOG_ARTIFACT_STORAGE_PROVIDER` 从 ALIYUN_OSS 改成 LOCAL_DISK 后，本机回归测试第 1 轮在 "Activation + handoff + bootstrap download" 阶段直接失败：

```
HTTP 404 from /api/v1/installer-handoffs: {"code":"CATALOG_ARTIFACT_OBJECT_NOT_FOUND",
"message":"Uploaded artifact object does not exist in storage."}
```

**根因**：provider 是**部署级全局配置**，决定服务端用哪个 `ArtifactStorageClient` 去取对象；而**存量 artifact 行的 `storage_provider` 记录的是发布时的值**。线上 feed 的活跃版本 `0.2.0-ci.5.10`（以及 ci.5.0–ci.5.9 等全部历史版本）的 4 个 artifact 都是 `ALIYUN_OSS` → provider 切成 LOCAL_DISK 后，服务端改去 `/srv/reachflow/test-objects/` 找那个 OSS 对象，本地根本没有 → handoff 404 → 客户端拿不到下载地址。诊断证据：那次激活码行的 `download_artifact_id` 为空（服务端无法解析可下载对象），而历史上正常激活码都指向同一个 `ALIYUN_OSS` 的 artifact。

**修复**：把 provider 改回 `ALIYUN_OSS`（env 备份 `.bak-<ts>-preoss-restore`，`systemctl restart distribution.service`，约 140s 就绪；验证 active + 8081/8082 LISTEN + `/management/health` 200 + 启动窗口 ERROR 计数 0）。LOCAL_DISK 的代码/配置/nginx 路由全部保留，随时可再切。

**正确做法（关键结论）**：若要用 LOCAL_DISK 做测试期分发，**不能靠切换 provider 让存量版本改走本地盘**——必须**重新发布一个版本**，让它的 artifact 在上传时就落进本地盘（`storage_provider=LOCAL_DISK`）。也就是"provider 决定新对象写哪里，不决定旧对象怎么读"。

**附带风险（已实测）**：该服务器上 ALIYUN_OSS 存量 88 行、LOCAL_DISK 仅当天 synthetic 测试 4 行——即切换期间没有正式发布被误写本地盘；切换窗口内任何新发布会写入本地盘，切回 OSS 后这些新对象同样会读不到。**结论仍是：同一个 DB 实例上不要来回切 provider，切换前先确认没有待下载的存量版本会因此失效。**


### `9e83aca2-09f9-4db6-bf97-8b3b06c0f393`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T09:01:16.368Z`


**适用边界**：ReachFlow handoff 报 CATALOG_ARTIFACT_OBJECT_NOT_FOUND，或设计 staging 清理策略时


**标签**：`reachflow` `handoff-404` `staging-cleanup` `对象生命周期` `诊断修正` `LOCAL_DISK`


## ReachFlow handoff 404 的真因：staging 对象被清理，而 handoff 依赖 staging（2026-09-13 定位修正）

**现象**：installer handoff 返回 `HTTP 404 {"code":"CATALOG_ARTIFACT_OBJECT_NOT_FOUND","message":"Uploaded artifact object does not exist in storage."}`，导致激活→下载 bootstrap 的第一步就断，整个真实回归跑不通。

**真因（DB 证据）**：live 版本 `0.2.0-ci.5.10` 的 `BOOTSTRAP_TEMPLATE` artifact（`865f7988-6e42-49fb-b604-8ebfa7815324`）：
```
staging_deleted_at           = 2026-09-10 19:04:11
staging_cleanup_requested_at = 2026-09-10 19:04:11
```
即它的 **staging 对象（objectKey `catalog/pending/<artifact-id>`）在 09-10 就被正常的 staging 清理流程删除**，而 handoff/bootstrap 下载引用的正是 staging 对象 → 之后所有 ci.5.10 的 handoff 必然 404。注意这**早于** 2026-09-13 的任何 provider 切换操作，所以不是当天操作造成的。

**诊断修正（重要教训）**：我最初把 404 归因于"provider 从 ALIYUN_OSS 切到 LOCAL_DISK"，那只是问题的**一半**——切 provider 确实会让 OSS 上的对象不可读（服务端改用本地盘客户端去找），但**即使切回 OSS，staging 对象也已不存在**，404 依然存在（回归 R1–R3 三轮在我切回 OSS 之后仍全部 404 即为证据）。**结论：两个独立缺陷叠加，必须分别验证对象级存在性，而不是只查 provider 配置。**

**含义与修复路径**：
- staging 清理策略与 handoff 依赖冲突：已被 release 引用的 staging 对象若被清理，该版本的分发链即永久失效。要么让 bootstrap/handoff 改取 published 对象（`catalog/releases/<release>/artifacts/<id>`，该对象 `object_deleted_at` 为空、未被清理），要么在发布后把 staging 对象纳入保留策略。
- 最快的恢复方式是**发布新版本**：2026-09-13 已完成 LOCAL_DISK 发布 `0.2.0-ci.5.11`（release `46a382a8-2232-4a46-bff7-e08b5ac9af54`），其 4 个 artifact 均 `VERIFIED/LOCAL_DISK`，staging 与 published 对象都在（本地盘 8 个对象、共 874MB），feed 已切至 ci.5.11（active=true）。

**诊断要点**：判断"对象是否真的存在"要看 `release_artifacts` 的 `staging_deleted_at` / `object_deleted_at` / `*_cleanup_requested_at` 四个字段，再结合 provider 与实际存储位置核对；不要只看 provider 配置就下结论。


### `ee6906f0-05d6-4d7f-b4ca-8d7d45a841f2`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T09:37:33.494Z`


**适用边界**：改 ReachFlow/delivery 的 nginx 配置或做限流、下载直出、安全口径相关改动时


**标签**：`reachflow` `nginx` `限流` `cloudflare-tunnel` `secure_link` `安全口径` `TPM` `运维`


## ReachFlow 运维要点：Cloudflare Tunnel 下的限流、下载密钥与安全口径（2026-09-13）

**入口拓扑（关键前提）**：公网入口是 **Cloudflare Tunnel**（`cloudflared.service` active，token 模式 `/etc/cloudflared/distribution-nightly.env`）→ nginx `listen 127.0.0.1:8080`。因此 **nginx 看到的 `remote_addr` 恒为 127.0.0.1**（access log 实测全是 127.0.0.1）。**任何按来源限流/封禁的配置都必须用 Cloudflare 注入的 `CF-Connecting-IP`**，直接用 `$binary_remote_addr` 会让所有客户端塌缩成同一个桶、比原来更糟。

**已落地的限流改造（delivery commit `18efa3f`，线上已 reload 验证）**：
- `map $http_cf_connecting_ip $distribution_client_key { default $http_cf_connecting_ip; "" $binary_remote_addr; }`
- `limit_req_zone $distribution_client_key zone=distribution_api_client:10m rate=10r/m`（按来源，防单点耗尽）
- 保留 `distribution_api_global`（30r/m）作为 `/api/` 的**第二层**总量兜底；`/api/` 同时挂两个 limit_req（per-source 在前）
- 新增 `distribution_feed_global`（120r/m）承载 feed/上传类路由，避免刷 feed 耗尽 API 桶
- 另加 `limit_conn distribution_client_connections 16`（per-source 连接数）
- 坑：用脚本批量 `str.replace` 改这类配置时，`/api/` 与其它 location 的 limit_req 行**文本相同**，会被一起改掉（我第一次就把 `/api/` 的 global 兜底误换成了 feed 桶），务必按带上下文的整块模式替换并在改完后回读上下文确认。

**下载直出与密钥**：LOCAL_DISK 对象直出用 nginx `secure_link`，签名密钥以明文写在服务器配置里（`set $reachflow_local_disk_download_secret=...`），**绝不能同步进 git 仓库**；仓库模板只同步限流改动，并在提交信息中注明该路由与密钥由部署环节注入。

**安全审查的定性（涟漪 2026-09-13 拍板，按此执行）**：
- 激活码是**永久凭证**，**卡的是"使用"而不是"下载"** → 激活码/handoff 不设 TTL 是设计，不是缺陷（绑定后由签名验证控制）。
- 需要先"拿下服务器/发布链/应用主机"才成立的攻击场景**一律不考虑**（故 P1-01/02/05/06 不做）；发布链只要求"有身份即可提交"。
- 不再声称"TPM 绑定 = 硬件身份证明"：现行生产激活是 Windows PCP per-user P-256 签名密钥 + 公钥/keyId 注册 + ES256 canonical signature 验证；AK/EK、creation evidence、quote、ActivateCredential、TPM session bearer 均不属于生产路径（服务端 `attestation_*` 已随 V58/V60 退役）。对外表述禁用"硬件 TPM 身份绑定"。旧文档（客户端协作说明、`scripts/scenario-simulation.md`）已按此更新，commit 在 ReachFlow 本地仓库 `ac21504`（该仓库无 remote，本地提交即可）。


### `dbac9f0c-9eb1-4765-bf0d-052d67cedbbe`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T10:00:39.553Z`


**适用边界**：Windows 上出现意外控制台黑窗（GUI 程序/自动化工具链）时定位来源


**标签**：`windows` `黑窗` `conhost` `PE-subsystem` `windowsHide` `velopack` `codex` `诊断方法`


## Windows 黑窗来源定位法与 ReachFlow 实测结论（2026-09-13）

**诊断法（这次有效，可复用）**：
1. **先验所有可执行文件的 PE subsystem**——读 PE 头：`pe = ToInt32(bytes, 0x3C)`，校验 `PE\0\0`，Subsystem 在 Optional Header 偏移 68，`2 = WindowsGUI`（不弹窗）、`3 = Console`（会弹窗）。**注意 Subsystem 偏移在 PE32/PE32+ 都是 68**。
2. **Velopack 包的内部 exe 也能验**：Setup.exe 日志会打印 `Bundle offset`，从该偏移把内嵌 zip 切出来解压即可逐个验（本次 Setup 132MB / offset 4461568 / bundle 128MB）。
3. **抓现行**：后台循环每 150–200ms 采样 `Get-CimInstance Win32_Process`，记录**新增 PID + ParentProcessId + CommandLine**。关键是**记录父进程**——`conhost.exe` 的父进程就是真正弹窗的进程，光看进程名会误判。采样间隔必须 ≤200ms，否则短命进程会漏。
4. **`conhost.exe` = 控制台窗口宿主**：看到它就说明那一刻有控制台窗口被创建。

**ReachFlow 实测结论（2026-09-13）**：
- **所有交付可执行文件都是 `WindowsGUI`**：C# 全 `WinExe`、Rust `update_host` 有 `#![cfg_attr(windows, windows_subsystem = "windows")]`、Go tpm provider 用 `-H=windowsgui`；构建产物 11 个 + Setup.exe 内嵌 bundle 7 个（含 Velopack 自己的 `Squirrel.exe`）全部验证为 GUI。**黑窗从来不是产品程序自己的窗口**。
- **正常安装/卸载不弹窗**：卸载日志显示 `Update.exe --uninstall --silent`、`Silent: true`，且 Velopack 启动 hook 时的 `PROCESS_CREATION_FLAGS(134218752 = 0x8000400)` = `CREATE_NO_WINDOW | CREATE_UNICODE_ENVIRONMENT`。
- **codex agent 是黑窗的主要来源**：抓到 `conhost` 的父进程是 `codex.exe`，以及 `codex.exe → pwsh.exe → conhost.exe`。成因：`codex-dispatch` 用 `windowsHide: true`（=`CREATE_NO_WINDOW`）启动 codex，codex 自身因此**没有控制台**，它派生 `pwsh` 执行命令时无父控制台可继承，Windows 就给子进程**新建** `conhost`。**改成 `windowsHide: false` 会让 codex 常驻可见窗口，更糟**；彻底解决需 `CREATE_NEW_CONSOLE + SW_HIDE`（Node spawn 不暴露）。**客户拿到的安装包不含 codex，所以对客户交付无影响。**
- **中断恢复测试场景会弹**（目录名带 `Interrupted`），属人为制造异常的测试路径，非客户路径。
- 其他 conhost 来自 `CheckNetIsolation.exe` / `PCAppStorePac` 等系统或第三方软件，与项目无关。
- 顺带修掉的两处真实隐患（commit `48333d9`，ReachFlow 本地仓库）：`update_host/src/tpm_identity.rs` 用 `cmd.exe /D /S /C` 跑 `.cmd` 类型 TPM helper 时缺 `CREATE_NO_WINDOW`（已对全部 helper 路径加 `creation_flags(CREATE_NO_WINDOW)`）；C# 四处进程启动补 `CreateNoWindow`（bootstrapper、onboarding_core ×2、启动 Velopack `Update.exe` 的 legacy 清理）。

**注意**：产品侧的 `Update.exe` 自己再拉 `cmd`+`choice`（交互确认）时，外部参数**管不住**它创建的控制台——只能靠调用侧避免走到交互分支（`--silent` 已具备）。


### `660a2f2e-0f3c-4a7e-8885-2532d4bf81f7`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T10:01:12.552Z`


**适用边界**：ReachFlow 测试期 LOCAL_DISK 分发、发布者上传或 handoff 基础设施调试时


**标签**：`reachflow` `LOCAL_DISK` `非OSS` `稳定性回归` `失败恢复场景` `cloudflare-UA` `里程碑`


## ReachFlow LOCAL_DISK 非 OSS 链路三轮稳定性验证通过（2026-09-13）

**结论**：`0.2.0-ci.5.11`（package kind=test，feed=test-win-x64，release `46a382a8-2232-4a46-bff7-e08b5ac9af54`）在 **LOCAL_DISK** 下完成三轮完整 Windows 稳定性回归，**全部 PASS**；OSS 存量（88 行 artifact）未被迁移/删除/改写。报告：`D:\workspace\exp\reachflow-localdisk-distribution-test-20260913.md`。

**证据链（可复核）**：4 个 artifact 均 `storage_provider=LOCAL_DISK` + `status=VERIFIED`，pending 与 published 文件分别在 `/srv/reachflow/test-objects/catalog/pending/<id>` 与 `.../releases/<release>/artifacts/<id>`，size/SHA-256 与 DB 逐行一致；feed HTTP 200 且唯一目标为 ci.5.11；handoff 下载 URL 的 origin 为 `https://delivery.zhiyutech.net`、path 为 `/artifact-objects/installer-handoffs/<id>/ReachFlowBootstrap.exe`（**不含 `oss-cn-shanghai`**），curl 直出 200 且 SHA 与 handoff response 一致；nginx `/artifact-objects/` access log 有 200 命中（取证后已恢复 `access_log off`）。

**失败恢复场景 6/6 PASS**：安装中断（partial root → 重试 exit 0 恢复）｜同版本重装（第二次 exit 0，版本 XML 不变）｜自定义安装路径（`--installto` 生效）｜失效激活码（HTTP 400 `VALIDATION_FAILED` 正确拒绝）｜服务不可达（60s 内正确失败，重启后 active/health 200，**服务冷启动约 121 秒**）｜更新下载中断（HttpClient 流式下载受控中断得 15,048B partial，重试得 134,527,170B 且 SHA 与 feed 一致）。

**过程中发现的三处基础设施问题（重要，值得单独修）**：
1. **Cloudflare 会对 Python `urllib` 默认 User-Agent 返回 403** —— `installer-signing` worker 用默认 UA 调 handoff 会被 Cloudflare 拒绝；本次用带备份的临时 User-Agent 改动完成验证后已恢复原文件。**再次跑 handoff 前应把该修复作为独立变更正式落地。**
2. **publisher 通过对外 public URI 回传上传请求会失败**：第一次发布报 `OSS upload failed with HTTP 524`，根因是 loopback 上传 token 经 Cloudflare 往返出错（**不是真把 artifact 写进 OSS**）。临时把 `..._LOCAL_PUBLIC_BASE_URI` 改为 `http://127.0.0.1:8081`（发布后已恢复为正式域名）后成功。
3. 回归脚本自身两个问题已修：真实安装后遇到全局 update-host mutex（`another ReachFlow Core update host is already running`）→ 改为只清理本轮观察到的 PID + 有限重试；以及误用 feed slug 代替 channel UUID（服务端返回 `Invalid UUID string: test-win-x64`）。

**清理与保留**：本机三轮安装根/TPM owned keys/临时残留均由定向 cleanup 检查通过；服务器 7 个本轮 handoff 对象先备份到 `/home/admin/reachflow-localdisk-evidence-20260913/installer-handoffs-backup-20260913` 后删除。**ci.5.11 的 8 个 catalog 对象保留**（它仍是 active feed 的可回归版本）——**删除它们前必须先停用/切回 feed，否则会人为制造 404**。

**切回 ALIYUN_OSS 的步骤**（已写入报告，本次未执行）：备份 env → 恢复切换前备份或显式设回 ALIYUN_OSS → 重启并确认 active/health 无 ERROR → **把 active feed 恢复为 ci.5.10**（不要让 feed 指向本地对象已清理的 ci.5.11）→ 用 ci.5.10 做一次 handoff 200 + SHA 校验并确认 OSS 行数回到 88。


---

## 域：`projects/reachflow/build-env`（2 条）


### `f09588b0-d32c-48ed-80d7-354dbc6c524e`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-16T07:05:41.958Z`


**适用边界**：D:\workspace 本机的 ReachFlow/delivery 服务端构建；换机器需重新搭建


**标签**：`reachflow` `delivery` `java` `maven` `build-env` `tuna-mirror` `macos-tcc`


**本机已可独立构建 ReachFlow 服务端（`delivery`）——不再依赖任何外部构建机。**

## 本地工具链（2026-09-16 搭建并实测通过）

| 组件 | 位置 | 版本 |
|---|---|---|
| JDK | `D:\tools\jdk-25.0.4.1+1` | Temurin 25.0.4.1+1 LTS |
| Maven | `D:\tools\apache-maven-3.9.16` | 3.9.16 |
| Maven settings | `D:\tools\maven-settings.xml` | localRepository=`D:/tools/m2repo`，central 镜像=阿里云 `https://maven.aliyun.com/repository/public` |
| 本地仓库 | `D:\tools\m2repo` | ~170 MB 起 |

构建命令（每次新 shell 都要设 env，pwsh 进程间不保留状态）：

```powershell
$env:JAVA_HOME="D:\tools\jdk-25.0.4.1+1"
$env:PATH="$env:JAVA_HOME\bin;D:\tools\apache-maven-3.9.16\bin;$env:PATH"
mvn -B -s D:\tools\maven-settings.xml -DskipTests clean package   # 产物 app-service/target/distribution-app-service-0.1.0-SNAPSHOT.jar
```

实测：`mvn clean package` **BUILD SUCCESS，2 分 53 秒**（含依赖下载），产出 **79.0 MB** Spring Boot fat jar（`Repackaged archive, adding nested dependencies in BOOT-INF/`）。

## 关键事实与坑

1. **本机原本完全没有 Java 生态**：无 `java`/`mvn`/`mvnw`、无 `~/.m2`、无 gradle 缓存、无 Docker、无 WSL 发行版。所以**在 2026-09-16 之前，服务端 jar 从来不是在本机构建的**——是涟漪在另一台电脑上 build 的。
2. **生产主机只有 JRE 没有 Maven**：`/usr/bin/java` 是 OpenJDK 25.0.4，`command -v mvn` 为空，主机上也没有源码检出。所以「在服务器上 build」这条路不存在（而且那是 1 GiB 内存的生产机，不该拿来编译）。
3. **官方文档给的构建方式只有一条**：`ops/server/README.md` 的 `mvn clean verify`。仓库里**没有任何 CI**（无 `.github`、无 Makefile、无 Dockerfile）。
4. **下载源必须换镜像**：GitHub Releases 直连（adoptium 的 JDK）在本网络**卡在 0 字节**，`Invoke-WebRequest` 一个小时也下不完；清华 `mirrors.tuna.tsinghua.edu.cn` 同样文件 **25 秒**下完。Maven Central 直连也慢，已配阿里云镜像。
5. **`.gitignore` 的 `bin/` 规则**（客户端仓库那个坑）与本条无关，但同一类问题：环境相关文件要留意被静默忽略。

## 另一台曾用于构建的机器（macOS，供参考）

- `ssh cyan@100.88.182.45`（Tailscale: `cyanmacbook-air`，主机名 `cyandeMacBook-Air.local`）——**已配置好免密钥登录**（本机 key 直接可用，不需要密码）。
- 该机有 OpenJDK 25.0.3（Microsoft build），**没有 maven**；IntelliJ IDEA 2026.1 的 recent projects 里有 `$USER_HOME$/Documents/分发链路`。
- ⚠️ **但 SSH 访问不到 `~/Documents`**：macOS TCC 保护，`ls ~/Documents` 直接返回 `Operation not permitted`（目录本身 `drwx------`，属主就是 cyan，所以不是 Unix 权限问题）。
  要恢复远端访问需在该机「系统设置 → 隐私与安全性 → 完全磁盘访问权限」里给 `/usr/sbin/sshd` 授权——**需要在该机上有人操作**。
- 结论：**该机现在不是必需的**。除非将来要复现"历史上那个 jar 的构建环境"，否则一律在本机构建。


### `ee0fa07f-7d88-41b3-a613-e71d730cc4b5`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-16T07:22:47.957Z`


**适用边界**：在本机（Windows）构建/验证 ReachFlow delivery 服务端时；换构建机需重新确认


**标签**：`reachflow` `delivery` `测试` `windows` `基线对照` `maven`


**ReachFlow delivery 服务端测试套件在 Windows 上必然有 4 个失败——这是环境问题，不是回归。基线对照法已验证。**

## 实证（2026-09-16）

在**原始基线 commit `403d507`**（未含任何本轮改动）上单独跑这两个测试类，得到**完全相同的 4 个错误**：

```
LocalArtifactStorageClientTest.privateWritesAreExactAndDoNotOverwriteDifferentBytes:177 ? Artifact storage is temporarily unavailable.
LocalArtifactStorageClientTest.uploadsCompletesPromotesSignsAndDeletesAnArtifact:46   ? Artifact storage is temporarily unavailable.
TufMetadataFileStoreTest.mutableAliasesCanAdvanceOnlyAfterTheirVersionedFileExists:45 ? IllegalState Cannot atomically publish immutable TUF metadata.
TufMetadataFileStoreTest.permitsRecoveryOnlyWhenTheImmutableVersionedBytesMatch:28    ? IllegalState Cannot atomically publish immutable TUF metadata.
```

→ **结论：这 4 个是 Windows 平台的文件语义问题（原子发布 / 本地磁盘存储），与代码改动无关。**

## 为什么以前没人发现

历史上服务端 jar 是在**另一台电脑（macOS）**上 build 的，macOS 上原子 rename/hardlink 语义可用，所以一直是通过的。**换到 Windows 构建后必然踩到。**

## 实用影响（重要）

- `mvn clean verify` 在 Windows 上**永远失败**，无法作为构建闸门。
- **正确做法**：`mvn clean test` 跑全量看结果 → 人工确认"只有这 4 个已知错误" → 再用 `mvn -DskipTests clean package` 出 jar。
- 用 `-Dtest=A,B` 时 PowerShell 的逗号会被解析成数组，必须加引号：`"-Dtest=A,B"`；且需要 `"-Dsurefire.failIfNoSpecifiedTests=false"`（注意是 `surefire.` 前缀），否则在无匹配测试的模块上报错。
- 让 javac/Maven 报英文错误：`$env:MAVEN_OPTS="-Duser.language=en -Duser.country=US"`（默认中文输出在 GBK 管道下会变成 `????`，看不懂）。

## 迁移/回归纪律

以后任何"测试失败"的判断，**先用 pristine 基线跑同样的测试类做对照**，再下结论。这次就是靠这条把 4 个环境错误与真正的回归区分开的。

## 其他实测数字（基线，供对照）

`mvn clean test` → **Tests run: 142, Failures: 0, Errors: 4, Skipped: 2**（4 个即上述环境错误）。构建总时长约 50 秒（依赖已缓存）。


---

## 域：`projects/reachflow/client`（2 条）


### `df4cc5a9-e442-488e-b012-83ebfa8af8b1`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-16T08:11:27.736Z`


**适用边界**：用 SHBrowseForFolder/BIF_EDITBOX 做目录选择，或校验用户选择的路径时


**标签**：`reachflow` `SHBrowseForFolder` `UI缺陷` `UIAutomation` `端到端验证` `安装器`


**`SHBrowseForFolder` 的"建议目录不存在"会让它返回非完整限定路径（叶子名），并被错误循环放大。**

## 症状

安装程序弹出错误：「Installation directory must be an absolute local Windows path.」
（我校验代码里 `Path.IsPathFullyQualified(selected)` 返回 false 时抛的）

## 实测定位（UIAutomation 直接读对话框内部）

读「浏览文件夹」对话框的编辑框（`ControlType.Edit`，autoId=14148）：

```
ControlType.Edit  name='文件夹(F):' autoId='14148' VALUE='cyan'
```

**编辑框里只有 `cyan`** —— 一个叶子名，不是 `C:\Users\cyan`。

**触发条件**：`Test-Path $env:LOCALAPPDATA\ReachFlowCore` = **False**。
即传给 `BFFM_SETSELECTIONW` 的"建议目录"**不存在** → Shell 无法选中它 →
对话框以未解析的选择打开 → `SHGetPathFromIDList` 给出的是叶子名而非完整路径。

## 被循环放大的部分（真正的坑）

原实现：

```csharp
catch (Exception e) {
    ShowError(e.Message);
    suggestedPath = selected;   // ← 把刚被拒绝的坏路径当作下一轮初始选择
}
```

于是第二轮 `BFFM_SETSELECTIONW` 收到 `cyan`，编辑框变成 `cyan`，**越试越糟**，
用户永远出不去。

## 正确做法

1. **打开对话框前先 `Directory.CreateDirectory(suggestedPath)`**（仅当它是合法完整路径）。
   目录存在 → Shell 能选中 → 用户直接点确定就得到正确路径 → 根因消除。
2. **不要把被拒绝的路径回灌为下一轮初始选择**：只有在它本身是完整限定路径时才更新建议值，
   否则保留上一个已知良好的值。
3. **"选择结果不是完整限定路径"要当作 Shell/对话框问题，不是用户错误**：
   给中文可行动提示 + 重开对话框重试，但**仍然 fail-closed**，绝不接受无法校验的路径。
4. 面向用户的文案用中文并说明"哪里不对 + 怎么做"——抛原始英文异常消息在产品里是 UX 缺陷。

## 方法论教训（更值钱的一条）

这个缺陷之所以流到用户面前，是因为**新链路从未被真正端到端跑过**：
交付方只验证了"构建通过 + 单元测试通过"，而端到端当时被服务端版本不匹配挡住了。
**凡是替换了 UI 交互路径的改动，必须实机把那条交互跑一遍**——编译通过完全不能证明点击流程可用。

## 排查手段备忘

`Add-Type -AssemblyName UIAutomationClient` 在 **PowerShell 7 (Core) 和 5.1 下都能加载**，
两者都能枚举窗口、读控件树、用 `ValuePattern` 读编辑框真实值、用 `InvokePattern` 点按钮。
**不用截屏猜，直接读控件树的真实取值**——这次就是靠读编辑框值一步定位的。
注意 `$Pid` 是 PowerShell 只读自动变量，函数参数别叫这个名字。


### `635274cd-d512-40a6-b6e6-b98f7d9eeb8e`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-16T10:05:05.482Z`


**适用边界**：P/Invoke 调用返回字符串缓冲区的 Win32/Shell API（GetPathFromIDList、GetWindowText、Shell 名称类）时


**标签**：`win32` `pinvoke` `SHBrowseForFolder` `SIGDN` `StringBuilder` `ACCESS_VIOLATION` `powerShell陷阱` `reachflow`


**三个 Win32 互操作陷阱，全部实测复现过——一个崩溃、一个拿到 URL、一个拿到 1 个字符。**

背景：ReachFlow 两级 Installer 的「选择安装目录」用 `SHBrowseForFolder`，用户点完确定后走不下去
（报"不是绝对路径"），后来还变成**静默崩溃**。根因是三个独立缺陷叠加。

## ① `SHGetPathFromIDListEx` 参数顺序写错 → STATUS_ACCESS_VIOLATION

**真实签名**：
```c
BOOL SHGetPathFromIDListEx(PCIDLIST_ABSOLUTE pidl, PWSTR pszPath, DWORD cchPath, GPFIDL_FLAGS flags);
```
被误声明成 `(pidl, flags, path, cchPath)`，于是调用 `SHGetPathFromIDListEx(item, 0, sb, capacity)`
实际传入 **pszPath = NULL**、**cchPath = 一个被截断成 uint 的指针** → Shell 写内存时崩溃。

**症状极具误导性**：进程 **exit code = -1073741819 = 0xC0000005**，**不弹任何错误框、不写任何日志**，
看起来像"程序莫名其妙消失了"。Windows 事件日志里也没有应用错误记录。
**只有拿到 exit code 才能定性**——所以诊断脚本一定要打印退出码。

## ② `SIGDN_FILESYSPATH` 是 `0x80058000`，不是 `0x80068000`

`0x80068000` 是 **`SIGDN_URL`**，实测返回 `file:///C:/Users/cyan/AppData/Local/ReachFlowCore`。
它是 URL 不是路径 → `Path.IsPathFullyQualified` 永远 false → 校验永远失败。
两组值都实测确认过：
- `SHGetNameFromIDList(pidl, 0x80058000)` → `C:\Users\cyan\AppData\Local\ReachFlowCore` ✅
- `SHGetNameFromIDList(pidl, 0x80068000)` → `file:///C:/Users/...` ❌

## ③ `[Out] StringBuilder` 在这些 API 上不可靠 —— **这最可能是最初那个"叶子名"怪象的真凶**

同一个调用，用 `[Out] StringBuilder` 只返回 **`'C'`**（一个字符）；
换成**手工 `Marshal.AllocHGlobal` 的原始缓冲区 + `Marshal.PtrToStringUni`** 就返回完整路径。

这解释了整条线索：用户看到"编辑框里只有叶子名"、校验器收到非完整路径，
很可能根本不是 Shell 的问题，而是**封送层截断**。

**结论：凡是 Win32 API 通过指针返回字符串，一律用显式原生缓冲区，不要用 `[Out] StringBuilder`。**

## 排查方法论（比单个 bug 更值钱）

1. **先拿到退出码**再谈别的。GUI 子系统程序的崩溃默认无声无息。
2. **不要用 `& $exe` 直接调用 GUI 子系统程序**——PowerShell 不会等待它，`$LASTEXITCODE` 为空，
   看起来"瞬间成功"。要用 `Start-Process -Wait -PassThru` 才能拿到退出码。
3. **⚠️ `$Pid` 和 `$Host` 是 PowerShell 只读自动变量**，函数参数/变量千万别叫这两个名字，
   否则报 `Cannot overwrite variable ... because it is read-only or constant`。这次两个都踩了。
4. **怀疑某个 API 时，写一个最小探针直接调它**（`Add-Type` 内联 C#，不用建工程），
   一次就能把"是 API 行为"还是"我们封装错了"分开。这次三分钟就定位了三个 bug。
5. **交付方声称"验证通过"不等于验证通过**：这一版曾经提交过、还附了"实测编辑框为完整路径"的证据，
   但实际是**崩溃**。凡是替换交互路径的改动，必须由协调者自己重跑一遍真实链路。


---

## 域：`projects/reachflow/delivery-status`（2 条）


### `4b9c9f65-745a-4601-9dbb-8b71e0f14792`

类型 `project` · 状态 `superseded` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T05:34:53.206Z`


**适用边界**：新对话开工、需要恢复 ReachFlow 交付线上下文时；或需要确认当前线上/本机版本与下一步动作时


**标签**：`reachflow` `交付状态` `ci.5.31` `快照` `20260927` `交接`


**ReachFlow 交付状态快照（截至 2026-09-27 收尾，上一次实际工作 09-21）**

## 一句话
客户版 `0.2.0-ci.5.30` 已发布；**「下载即可用」目标未达成**——三个阻塞项完成两个，**新版本 `0.2.0-ci.5.31` 尚未构建、尚未发布**。

## 三个阻塞项
| 项 | 根因 | 状态 |
|---|---|---|
| A 下载页点下载报「操作失败，请稍后重试。」 | 客户浏览器 Chrome 87 无 `crypto.randomUUID`，前端点击抛 TypeError 且请求未发出 | ✅ 已修（delivery `73c6521`）**已部署到 /opt/distribution/web 并生产环境端到端验证 PASS** |
| B 装上打不开，报 `Could not find the WebView2 Runtime` | Tauri 壳依赖 Edge WebView2 运行库，客户机没装，安装链零检测零分发 | ✅ 已修（app `980d7f9`）**待打包** |
| C 双击已运行的应用弹「应用启动失败」+ 壳死了仍显示已启动 | 启动器/壳单实例冲突被当启动失败上报；管家 LAUNCH_OK 无存活判定 | ⚠️ 已修一半（app `ee21e6b`）——**启动器那部分放错源码树，不会随包发出，见下** |

## ⚠️ 下次出包前的必处理项
**启动器修复放错了树**：出包脚本 `外层内核树\scripts\build-windows-core-distribution.ps1` 第 61/268/363 行表明**随包的启动器来自外层内核树** `D:\workspace\zhiyutech\extracted\ReachFlow-Windows-Minimal-Distribution-Core-20260823\update_host`（crate `reachflow-core-update-host`）；而 `ee21e6b` 改的是 **app 仓库** `platform/release/update_host`（crate `customer-outreach-release-host`，1384 行 vs 390 行，**两者是分叉源码不是镜像**）。实测外层树里 `acquire_single_instance` 0 命中、`SingleInstanceError` 0 命中、旧 `bail!` 文案仍在 → **双击弹框的修复不会生效**，必须移植。**涟漪需拍板：外层树与 app 仓库谁是启动器权威源？**

## 下次开工第一步（任务收口仍不可用）
任务系统**依然无法标 done**（09-27 实测复现：`task_update done` → 422「done 必须提供至少一条 evidence_json」，而 DSH 工具 schema 无 evidence 参数）。根因：**线上 worker 已新、本机 profile 插件仍旧**（`C:\Users\cyan\.dsh\profiles\web\node_modules\@sagitta\memory\lib\tools.js` 时间戳仍为 09-07，`evidence_json` 0 命中，旧报错文案就在里面）。修复代码已在 `66e3197`（09-27 已推远端），但未被装载。
**动作**：`pwsh -NoProfile -File D:\workspace\sagitta-agent\scripts\install-profile-deps.ps1` → 重启 DSH → 复验 done 可提交 → 收口 4 条 in_progress 任务。

## 仓库一致性（09-27 实测）
- ReachFlow `demo-windows-fixes` = 远端 = **`ee21e6b`**（今天补推）
- delivery `main` = 远端 = **`73c6521`**，工作区干净
- sagitta-agent `main` = 远端 = **`66e3197`**（今天补推）
- 外层内核树 `master` = **`87c9987`**，**无 remote**

## 线上/本机实况
- 服务器：`product_releases` 2 条均 READY —— **`0.2.0-ci.5.30`（活跃）**、`ci.5.29`；磁盘 **7.3 GB 余量**（新归档约 1.85 GB，发布前需确认/清理）
- 本机已装 **`0.2.0-ci.5.30`**；**`out\reachflow-app-payload-ci531` 不存在**（新版本确实没开始构建）
- 激活码：ISSUED 15 / DOWNLOAD_CLAIMED 5 / REDEEMED 6；全新未用 `YRE67-4VJFU-FJ28Y-M9KZR-TDWPT`、`DLU8S-7TA4G-JLJRA-8QWUW-LJXEB`

## 归档
详细交接档案（含出包命令速查、日志速查、运维约定、风险清单）：`D:\workspace\archives\ReachFlow-交付状态与交接-20260927.md`

## 关键风险
`schemaVersion` 已 1→2（WebView2 引入）：旧 `runtime-supervisor.json` 配新管家会直接启动失败。payload 1.67 GB → 约 1.89 GB（+203 MB WebView2），客户首次下载相应增加约 200 MB（换来"零操作自动装运行库"）。


### `5cf0a99f-31a0-4a25-b6eb-d50e47068bb5`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T06:42:23.774Z`


**适用边界**：新对话开工、恢复 ReachFlow 交付线时读这一条；它是 2026-09-27 收盘的权威状态


**标签**：`reachflow` `交付状态` `快照` `20260927` `db892a3` `结构治理` `一条命令` `交接`


**ReachFlow 交付线状态快照（2026-09-27 收盘，本轮工作全部结束并推送）**

## 一句话
仓库已完成结构治理：**分发内核与应用本体统一到一个仓库、一条完整历史、一个发布入口**，已推送。但 **ci.5.31 尚未出包，完整构建一次都没跑过**（涟漪明确"不用复现"）。

## 仓库现状（`D:\workspace\zhiyutech\ReachFlow`）
- 分支 `demo-windows-fixes`，**本地 = 远端 = `db892a3`**，工作区已跟踪改动 **0 项**
- 提交数 76；跟踪文件 2454；`.git` 由 235.5 MB 降到 **26.2 MB**（回收 203MB WebView2 blob）
- 本地只剩 `demo-windows-fixes` 与 `main` 两个分支；无标签遗留、无 stash

## 本轮四件事
1. **结构合并**（`faf3e57`）：`git subtree` 把外部 Launcher 目录的分发内核（57 提交/85 文件）**连完整历史**导入 `platform/distribution-core/`；删除 app 仓库里那份**从未参与任何已发布包**的旧副本（`platform/release/{update_host,bootstrap,onboarding_core,tpm-attestation}`）与重复的 `build_windows_candidate.ps1`。根因：2026-09-21 修「重复双击弹失败框」改在了不参与出包的副本上，等于没修。
2. **清冗余**（`1ff5cc1`）：删 14 个历史遗留（乱码文件名的旧协作文档、实验笔记、`update-source-fix.diff`、CI-2/CI-3 一次性脚本、模拟 payload 夹具、`tpm-attestation/experiments/`）+ 补 `.gitignore`。
3. **一条命令入口 + 配置模板 + 文档**（`db892a3`）：新增 `platform/release/scripts/reachflow_windows_release.ps1`。
4. **git 卫生**（`db892a3`）：`apps/desktop/shell/src-tauri/gen/schemas/` 与 `permissions/autogenerated/` 是 Tauri 每次构建重新生成的文件，已取消跟踪并忽略（磁盘保留，构建会重建）。

## 怎么出包（唯一入口）
```powershell
pwsh -File platform/release/scripts/reachflow_windows_release.ps1 `
  -Version 0.2.0-ci.5.31 `
  -EnvFile platform/distribution-core/env/reachflow-test-win-x64.env `
  -Action all     # payload(冻结+组装) / package(默认，到出包) / all(含上传发布)
```
`-DryRun` 只打印四步完整命令行（已实测通过）。脚本**只编排、不复制逻辑**，依次调用 `build_windows_payload.ps1` → `assemble_app_payload.ps1` → `build-windows-core-distribution.ps1` → `publish-windows-core-over-ssh.ps1`。
**要点**：出包步骤必须显式传这三个参数（相对应用 payload 根目录解析，脚本默认值对不上本仓库结构，不传会报错），取值与 ci.5.30 的 `core-runtime.json` 一致：`-AppPayloadExecutable OutreachRuntimeSupervisor.exe`、`-AppPayloadServiceExecutable payload/tradeflow/CustomerOutreachService.exe`、`-AppPayloadPanelExecutable payload/CustomerOutreachShell.exe`。

## 刻意不在 git（换机器需补）
`.env`（模板在 `platform/distribution-core/env/*.env.example`；**本机已有一份填好的 `env/reachflow-test-win-x64.env`，被 `.gitignore` 排除**）、签名证书私钥（本机 `Cert:\CurrentUser\My`，指纹 `25B799D34CF83E79FD7A06315FE22241A93F6821`）、WebView2 203MB 安装包（构建时按 manifest 下载，需联网）、SSH 私钥、`build_windows_payload.ps1` 里硬编码的工具链路径。

## 未验证（别当成已验证）
- **完整出包一次都没跑**：参数由 ci.5.30 产物反推 + `-DryRun` 核对，但"跑一遍能出同样的包"未经实测。
- **取消跟踪 Tauri 生成文件后，全新 clone 首次构建能否自己生成它们**：推断可以，未实测。

## 两个环境障碍（都不是代码问题）
1. **codex 不可用**：`Failed to refresh token: 403 unsupported_country_region_territory`。codex 是 Rust 程序、**不读 Windows 系统代理**，只认环境变量；DSH 今天 13:28 重启后环境无代理变量 → 直连被拒。换 JP 节点后 `auth.openai.com` 经该节点仍不通（HTTP 000）。**修法**：给 DSH 启动环境加 `HTTPS_PROXY=http://127.0.0.1:7897`（连同 `NO_PROXY=localhost,127.0.0.1,::1`）后重启。本轮后半程因此改为自己实施。
2. **任务系统收口仍不可用**：profile 插件仍是 09-07 旧版，`task_update status=done` 仍被 422「必须提供至少一条 evidence_json」拒绝。修法：`pwsh -NoProfile -File D:\workspace\sagitta-agent\scripts\install-profile-deps.ps1` + 重启 DSH。

## 已确认无需处理
`windows-pre-fix` 本地分支经 patch-id 逐条核实：10 个独有提交中 **8 个与 demo 线改动逐字节相同**；第 9 个多改的 `collection_sync.py` 9 行在 demo 线里**以更完整形式已存在**（同字段+注释，文件也更全 1353 vs 1229 行）；第 10 个只是那条血脉的初始快照。→ **无内容需要合并**，分支已删（远端 `freeze/windows-pre-fix-2026-09-17` 有归档）。

## 详细交接档案（本地）
`D:\workspace\archives\ReachFlow-交付状态与交接-20260927.md`


---

## 域：`projects/reachflow/distribution`（1 条）


### `96828cbf-9464-4f71-b7e6-55b9ad23a817`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-16T03:57:28.019Z`


**适用边界**：ReachFlow 分发链路的存储选型、代码签名策略、证书轮换时


**标签**：`reachflow` `分发链路` `OSS` `LOCAL_DISK` `代码签名` `SPKI-pin` `根证书` `验收盲区` `实测`


## ReachFlow 分发链路三个硬发现（2026-09-15/16 实测）

### 一、OSS 比"放服务器本地盘"快约 100 倍（实测反转了直觉）

| 路径 | 文件 | 实测速度 |
|---|---|---|
| **OSS**（三级域名） | 170 MB | **6.5 秒下完 ≈ 26.8 MB/s** |
| **LOCAL_DISK**（服务器本地盘经 Cloudflare Tunnel 直出） | 6.5 MB | 25–35 秒 ≈ **0.2–0.3 MB/s** |

**背景**：曾因"OSS 下载 10KB/s 太慢"的判断，把 provider 从 `ALIYUN_OSS` 切成 `LOCAL_DISK`（对象落 `/srv/reachflow/test-objects`）。实测证明这个方向是**反的**——瓶颈是**服务器出口带宽（~2 Mbps）**，本地盘直出把全部客户流量压到这台机器上，反而最慢。

**服务器侧对照**：同一个 bootstrap URL，客户端下载 175–211 KB/s，**服务器自己下载自己的公网地址也只有 205–843 KB/s** → 瓶颈在服务器出口/Cloudflare Tunnel，不在客户端网络。

**正常路径与坑**：OSS 必须用**三级域名** `https://<bucket>.oss-cn-shanghai.aliyuncs.com/<key>`；用「二级域名+路径」（`oss-cn-shanghai.aliyuncs.com/<bucket>/<key>`）会返回 `SecondLevelDomainForbidden`（**签名是对的**，报错与签名无关，容易误判）。

**切换 provider 的已知坑（09-13 踩过、09-15 再次验证）**：provider 是**部署级全局配置**，决定"新对象写哪里"，**不决定"旧对象怎么读"**。直接切 provider 会让现有 LOCAL_DISK/OSS 对象失去读取路径（handoff 404）。正确顺序：**切 provider → 重新发布一个版本（新版本号，因 `ux_product_releases_product_version` 唯一约束不能重发同版本）→ 验证**。

### 二、用自签代码签名证书 → **干净机器装不上**（验收盲区）

**现象**：客户在干净机器上装，报 `ReachFlow could not start the secure onboarding core. The onboarding core authenticode signature is invalid`。

**根因**：Bootstrap 用 `WinVerifyTrust` 验证 OnboardingCore，要求**证书链能验证到受 Windows 信任的根**；我们用自签测试证书（`CN=ReachFlow Test CodeSigning 2026`），客户机器没有那张根证书 → 链验证失败。

**盲区（教训）**：此前**所有回归（三轮稳定性 + 6/6 失败恢复场景）都在装了根证书的本机跑**，全部 PASS，**从未在干净机器上验证过**——验收环境与被验收对象同源，等于自证清白。

**修法（涟漪拍板"先确保能跑通"）**：commit `b98c8d8` 把判断从「与」改为「或」：
```
现在：签名存在 AND 链信任通过 AND SPKI pin 匹配
改后：签名存在 AND (链信任通过 OR SPKI pin 匹配)
```
关键实现细节（值得复用）：**保留 `WinVerifyTrust` 调用**（只捕获异常取状态码），**仍然提取签名者证书并比对 pin**，且只对 `IsChainTrustFailure()` 认定的**证书路径/信任类错误码**（`CERT_E_EXPIRED`、`CERT_E_UNTRUSTEDROOT` 等）放行；**摘要损坏/签名缺失/格式非法一律照旧抛异常**。这样放宽面比"删掉验证"小得多，且换成受信任 CA 证书后可一步回退。

**验证方法（可复用）**：`CurrentUser\Root` 的证书**删除/添加都要 UI 确认**，`Remove-Item` 会报"此操作针对用户根存储，不允许使用 UI"——**必须用 `certutil -user -delstore Root <thumbprint>`**（命令行下可用）。实测：移除两张根证书后跑完整回归，**9/9 PASS**（激活/下载/安装/更新链/卸载全通），证明干净机器可装。

### 三、SPKI pin 与签名证书**绑死**，换证书时必须同步改服务端配置

**pin 的流转链**：
```
服务器配置 DISTRIBUTION_INSTALLER_SIGNING_ONBOARDING_CORE_SIGNER_SPKI_SHA256
  → Java（LoopbackInstallerBootstrapSigner 的 @Value 注入）
  → 放进 manifest（worker 注入 Bootstrap 的 PE trailer）
  → 客户端读出来验证 OnboardingCore
```
即 pin 的值**不在数据库**（`release_artifacts` 无 spki 列），而是**服务端配置项**，且必须严格等于"签名 OnboardingCore 那张证书"的 SPKI SHA-256（43 字符 base64url）。

- **同证书重新构建** → pin 不变，服务端不用动
- **换证书**（如改买 OV 证书）→ **pin 必须同步更新**，否则新包会被客户端拒绝

**建议**：构建脚本里加一步自动校验（构建后算证书 SPKI，与服务端配置比对，不一致直接报错），防止换证书时静默失效。

### 附：构建环境的两个坑（本机复现过）

1. **`signtool.exe` 不在默认 PATH** → 构建报 `Required build command is unavailable: signtool.exe`。路径：`C:\Program Files (x86)\Windows Kits\10\bin\10.0.26100.0\x64\`。
2. **构建脚本的参数默认值取自环境变量，不读 `.env`** → 证书指纹必须显式传 `-OnboardingCoreSigningCertificateThumbprint`，否则报 `must be a CurrentUser\My certificate SHA-1 thumbprint`。（`.env` 是**发布脚本**才读的，两者不是一回事。）

**发布脚本**：客户端仓库 `scripts\publish-windows-core-over-ssh.ps1`，一条命令完成"打包 → scp 到服务器 `/srv/reachflow/core-incoming` → 受限账号调 root publisher 发布"，332 MB 实测 **4.6 分钟**。


---

## 域：`projects/reachflow/distribution-chain`（9 条）


### `2c722ffc-f1b5-42b3-b920-9252c85311a2`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-16T06:53:53.465Z`


**适用边界**：适用于 ReachFlow 分发链路的授权/门禁设计；其他项目需另行核实是否已有同类端点


**标签**：`reachflow` `b1` `authorization` `device-startup-leases` `reuse-existing`


**ReachFlow B1 修复不需要新建服务端接口——服务端早已具备该能力，客户端从未调用。**

计划中的「任务4：新增服务端在线授权校验端点」**已取消**，改为纯客户端改造。

## 发现

`delivery` 仓库 HEAD `403d507` 已存在端点 `POST /api/v1/device-startup-leases`：
- 控制器 `DeviceUpdatesController.createDeviceStartupLease`（`app-service/.../entitlement/controller/DeviceUpdatesController.java:29`）
- facade `DeviceUpdateFacadeImpl.startupLease`（`service/DeviceUpdateFacadeImpl.java:41`）→ `binding()` 校验：NOT_FOUND / PAUSED / REVOKED / TPM key 不匹配
- 签名校验走 `DeviceTpmRequestVerifier`（`service/DeviceTpmRequestVerifier.java:93-108`：`STARTUP_LEASE_PATH` 属受保护路径，scope=`device:update`）
- 实测语义（`DeviceSecurityException.java`）：401 `TPM_REQUEST_INVALID`（签名/时间戳/重放）、403 `DEVICE_BINDING_PAUSED|REVOKED`、404 `DEVICE_BINDING_NOT_FOUND`、503（OpenAPI `device-startup-leases.yaml` 声明的「Lease signing 暂时不可用」）
- 返回：8 小时 TUF targets key 签名的 compact JWS lease

**恰好就是「200 授权通过 / 403 明确拒绝 / 5xx 服务不可用」三态**，与涟漪选定的「先固定联网、无本地缓存无宽限期」语义完全吻合。

## 关键事实

`update_host`（Rust）代码里 **grep 不到任何 startup lease / lease 相关调用**——服务端提供的能力客户端从未使用。这正是 B1 红灯（`distribution.rs:195 is_activated()` 纯本地状态判断）的根因：客户端启动时根本没做任何在线校验。

## 影响

- 节省一个完整的服务端改造 + 一次生产部署依赖；B1 修复变成**纯客户端**工作（`update_host` 启动门禁调用该端点）
- 推论（重要）：**这个项目里"要新增能力"的直觉必须先证伪**。服务端模块 `entitlement` + `update` 已相当完整，很多"要新建"的东西其实已有对应端点，只是客户端没用。派任务前先搜 API 契约（`api/openapi/paths/`）与 facade，比先设计新接口便宜得多。

## 待验证（不确认不得当成事实）

- 生产 product/channel 的激活策略 `tufRequired` 必须为 true，否则 `requireTuf()` 会抛 `EntitlementException.tufPolicyRequired()` 而误伤合法设备（`DeviceUpdateFacadeImpl.java:47-51`）
- `TufRepositoryService.startupLease` 首行 `ensureInitialized(productId)` 在 TUF 仓库未初始化时会 5xx


### `f105bfba-130a-43da-9432-f0556b837d80`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-16T06:55:32.799Z`


**适用边界**：适用于 ReachFlow 客户端仓库（及其 .gitignore 的 bin/ 规则）；其他仓库需单独检查


**标签**：`reachflow` `gitignore` `rust` `test-fixture` `security` `b1`


**ReachFlow 客户端仓库 `.gitignore` 的 `bin/` 规则会静默吞掉 `update_host/src/bin/*`——Rust 测试辅助工具永远不会被提交。**

## 事实

`ReachFlow-Windows-Minimal-Distribution-Core-20260823\.gitignore` 第 3 行是 `bin/`（本意是排除 MSBuild 的 `bin/` 输出目录）。但 Rust 约定 `src/bin/*.rs` 是**附加二进制的源码目录**，不是构建产物。

实测：`git check-ignore -v update_host/src/bin/make_test_activated_state.rs`
→ `.gitignore:3:bin/	update_host/src/bin/make_test_activated_state.rs`

即该文件被忽略、`git status` 里**完全不可见**，不会被提交。

## 为什么危险

1. **静默丢失**：任何放进 `update_host/src/bin/` 的源码都在 git 视野之外——不报错、不提示、提交不上。以后写正式小工具放这里就会凭空消失。
2. **不可复现**：测试辅助工具进不了仓库，别人（或未来的回归流程）无法重建它，本地验证方法随之失传。
3. **隐蔽的绕过物**：本次出现的 `make_test_activated_state.rs` 是一个「伪造已激活设备状态」的工具（写入随机 `device_binding_id` + `binding_status=ACTIVE`）。结合 B1（`is_activated()` 纯本地判断），它就是一个可用的绕过手段。它**因为 gitignore 而从不出现在 `git status` 里**——正是最需要被看见的东西看不见。
   - 实际发布风险为低：`build-windows-core-distribution.ps1` 只显式拷贝 `update_host/target/release/reachflow-core-update-host.exe`，不会拷 `make_test_activated_state.exe`，不会进分发产物。
4. **与 B1 修复的相互作用**：B1 加上「启动时在线 TPM 校验」后，伪造的本地状态**不再能通过**（服务器会用注册的 TPM 公钥验签，伪造 state 只能拿到 401）。依赖该工具的验证流程会在 B1 落地后失效——两条线必须协调，别把「测试工具失效」误判成「B1 改坏了」。

## 建议

- 把 `.gitignore` 的 `bin/` 改为锚定形态（`/bin/`、`**/bin/` 仅针对 .NET 项目目录），别让 `src/bin/` 被吞。
- 测试用工具改为放在不被忽略的路径（如 `update_host/tests/` 下的集成测试，或 `tools/`），并显式提交。
- 涉及"伪造激活状态"的工具，即使只用于测试，也应在仓库里有明确记录（否则它就是一个无人看守的绕过面）。


### `e463cdf4-8b68-4e61-baa7-693654e9f5ab`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-20T06:56:45.886Z`


**适用边界**：在本机用 outer 的 build-windows-core-distribution.ps1 打包 Windows 分发包时


**标签**：`reachflow` `构建` `build-windows-core-distribution` `AppPayloadDir` `signtool` `PATH`


**outer 构建命令的完整可用形态（2026-09-20 实测通过，产出 ci.5.26）**

```powershell
# signtool 不在默认 PATH，必须先补，否则脚本在 Require-Command 处直接抛错
$env:PATH = "C:\Program Files (x86)\Windows Kits\10\bin\10.0.26100.0\x64;$env:PATH"
& 'D:\tools\powershell-7.6.6\pwsh.exe' -NoProfile -File '.\scripts\build-windows-core-distribution.ps1' `
  -PackageKind Test -Version '0.2.0-ci.5.26' -OutputRoot 'out/windows-core-distribution-ci5.26' `
  -AppPayloadDir 'D:\workspace\zhiyutech\ReachFlow\out\reachflow-app-payload-demo' `
  -AppPayloadExecutable 'OutreachRuntimeSupervisor.exe' `
  -AppPayloadServiceExecutable 'payload\tradeflow\CustomerOutreachService.exe' `
  -AppPayloadPanelExecutable 'payload\CustomerOutreachShell.exe' `
  -OnboardingCoreSigningCertificateThumbprint '25B799D34CF83E79FD7A06315FE22241A93F6821' `
  -SkipSignatureVerification -DistributionProductId 'abb4ca71-ead2-455f-a391-620418dc99b9'
```

## 三个必踩的坑

1. **`-AppPayloadServiceExecutable`/`-AppPayloadPanelExecutable` 是相对 payload 根**，不是相对 app 仓库。app payload 自带一层 `payload/`，所以必须传 `payload\tradeflow\CustomerOutreachService.exe`，否则抛 `AppPayloadService executable is missing`。校验点：`stage/app/core-runtime.json` 应含 `payload/payload/tradeflow/CustomerOutreachService.exe`。
2. **signtool.exe 不在默认 PATH**（Windows Kits 目录未加入 PATH）→ 构建在 `Require-Command 'signtool.exe'` 即失败。dotnet/cargo/vpk/go 都在 PATH。
3. **`-SkipSignatureVerification` 是必需而非省事**：自签测试根已按涟漪要求从本机信任库移除，签名的 `/pa` 自检必失败（CERT_E_UNTRUSTEDROOT）。该开关**只跳过自检，签名照常**；`-SkipSigning` 才是真不签——用错会导致安装时报 "The Setup package integrity or signature check failed."。

## 发布前必须同步 .env

`publish-windows-core-over-ssh.ps1` 会校验 `REACHFLOW_VERSION` 与 `candidate-manifest.json` 一致（不一致直接抛错），故每次新版本要同步改 `.env` 的 `REACHFLOW_VERSION` 与 `REACHFLOW_OUTPUT_ROOT`。`.env` 被 `.gitignore` 的 `*.env` 忽略，属本机运行时配置。


### `11ff7c9d-bd43-483b-8dec-8c832f7d60a8`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-20T06:56:46.027Z`


**适用边界**：在 ReachFlow 分发链路上判断"改哪棵树/从哪棵树构建发布包"时


**标签**：`reachflow` `组件树` `platform-release` `出货树` `代际差异` `拓扑`


**ReachFlow 分发组件存在两棵树，且处于不同代际——出货树是本机 outer（活目录），app 仓库 platform/release 是更早代际的参考快照。**

## 两棵树（2026-09-20 实测）

| | outer（活目录/出货树） | app 仓库 `platform/release/` |
|---|---|---|
| 路径 | `D:\workspace\zhiyutech\extracted\ReachFlow-Windows-Minimal-Distribution-Core-20260823` | `D:\workspace\zhiyutech\ReachFlow\platform\release` |
| 远端 | **无**（仅本地 git） | 随 app 仓库（origin=ZhiyuTech-team/ReachFlow） |
| 结构 | `bootstrapper/`；`update_host/{main.rs 46KB, cleanup.rs, build_projection.rs, logging.rs, distribution.rs 31KB}` | `bootstrap/`；`update_host/{main.rs 13KB, distribution.rs 73KB 单体}` |
| 构建入口 | `scripts/build-windows-core-distribution.ps1` → `out/windows-core-distribution-ci5.2x` | `platform/release/scripts/build_windows_candidate.ps1`（自包含整套安装器） |
| TPM 注册协议 | 两段式 `tpm-key-enrollment-challenges/-complete`（签名密钥注册＝线上服务器在跑的那代） | HEAD 为三段式 `tpm-enrollment-challenges/-enrollments/-complete`，且用 EK ActivateCredential（credential+secret+ekPublicSpki）＝本机 TPM 禁用该命令后已放弃的那代架构 |

**证据**：ci.5.24/5.25/5.26 全部由 outer 构建，ci.5.24 已完成真实端到端安装+激活；线上服务器是两段式接口，只与 outer 匹配；app 仓库 `docs/LAUNCHER_COLLABORATION.md` 自己写"此仓库没有实际Windows安装包，激活路径需安装包团队对照真实版本核对"。

## 结论

- **出货树＝outer**。改外围安装/更新逻辑改 outer；app 的 `platform/release` 只作协作参考，不要据它推断线上行为。
- 两棵树的 `update_host` 是不同代际（app 的 73KB `distribution.rs` 单体含 outer 已拆出的模块），**禁止互相覆盖式同步**，只能按功能逐项移植。
- app 工作树 2026-09-20 有一批**未提交**改动（`tpm-attestation/*`、`update_host/src/{distribution.rs,tpm_identity.rs}`）：把该树从 EK ActivateCredential 改成 AK Certify（`attestationScheme`/`publicKeyThumbprint`/`activationSecret`），与 delivery 仓库 A 侧服务端改造（commit 05cd0e0）配套。**服务端改造未部署**（线上仍两段式；部署会让已发布的客户端注册失败），属"客户端+服务端必须同时切换"的协调式迁移。

## 为什么不立刻切新协议

涟漪的优先级是"安装包下载后可用且能正常更新"。Certify 迁移是**加固**（A 报告自记残余风险：无 EK 信任链时 AK 仍可软件伪造），不是修 bug，却会让当前已验证链路失效 → 先发可用包，迁移留作独立一次协调升级。


### `e7e6982d-3464-4c4e-8356-71836a68ed31`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-20T07:11:13.447Z`


**适用边界**：恢复/核对 ReachFlow 客户测试包交付状态时；或重跑 E2E 回归时


**标签**：`reachflow` `端到端` `回归` `ci.5.26` `InstallRoot` `激活码` `MOTW`


**ReachFlow 客户测试包 0.2.0-ci.5.26 真实端到端全绿（2026-09-20，含今日 MOTW/直启加固）**

## 证据（regression-result.json，runId=20260920T150634823Z-b42e52ca，overall=PASS）

| 阶段 | 结果 |
|---|---|
| CLEAN baseline | PASS（uninstall 无残留） |
| 激活码 + handoff + bootstrap 下载 | PASS（bootstrap 6,802,128 B，sha256 74a13c5e…，`unblockBefore=False/unblockAfter=False`＝下载链本身不产生 MOTW） |
| Bootstrap UIAutomation 安装 | PASS（完成框原文：`ReachFlow 安装完成。安装位置：C:\Users\cyan\AppData\Local\ReachFlowCore … 现在可以正常使用 ReachFlow`） |
| 激活状态 | PASS（`activated=True; bindingStatus=ACTIVE`）＝TPM 注册在**线上两段式协议**下成功 |
| 安装版本 | PASS（`sq.version=0.2.0-ci.5.26`） |
| 无可见控制台窗口 | PASS |
| 更新链路 | PASS（feed=0.2.0-ci.5.26，update exit 0） |
| 授权包路径 | PASS（TUF feed + 授权 full-package 下载完成） |

另有独立证据：`%LOCALAPPDATA%\ReachFlowData\launcher\current-build.json`=`0.2.0-ci.5.26`/stage=test（版本投影由安装器写入）；`launcher.log` 里 `AUTH_START→AUTH_OK activation_completed`；`%LOCALAPPDATA%\ReachFlowCore\reachflow-motw-cleanup.log`=`scanned=845; removed=0; failures=0`（今日新加的 MOTW 清理器已上线执行）；应用真在跑：`OutreachRuntimeSupervisor` + `CustomerOutreachService` + `CustomerOutreachShell`（窗口标题 ReachFlow），服务 `/health`=200 `{"status":"ok","service":"customer-reachflow"}`、`/openapi.json`=200（172 KB）。

## 两个必须记住的坑

1. **安装目录是 `%LOCALAPPDATA%\ReachFlowCore`，不是 `ReachFlowCoreTest`**：`bootstrapper/Program.cs:237` 硬编码默认安装目录 `ReachFlowCore` 并传给 Setup `--installto`，而 test 包的 packId 是 `ReachFlowCoreTest`（两者独立）。`reachflow-regression.ps1` 的默认 `-InstallRoot` 仍是 `...\ReachFlowCoreTest` → **脚本默认跑会一直等不到 "installationReady" 直到 15 分钟超时**。正确用法：显式传 `-InstallRoot "$env:LOCALAPPDATA\ReachFlowCore"`（uninstall-reachflow.ps1 对显式路径会改用 Velopack 标记校验，能正常清理）。
2. **同一个激活码只能绑一台设备**：E2E 自测必须用独立激活码，否则会把客户那台机器的码提前绑到本机（`device_bindings` 1:1 code↔key）。另外 `activation_codes.download_artifact_id` 可能为空，此时仍在 handoff 时正常解析出可下载对象（本次新码为空但 handoff 201 READY）。


### `7eae4fc7-8a2c-4715-80d1-1c9b3babd566`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-20T08:53:20.588Z`


**适用边界**：恢复 ReachFlow 分发链路/TPM 注册相关工作时；排查 TPM_REQUEST_INVALID 或注册验签失败时


**标签**：`reachflow` `TPM` `AK` `Certify` `attestation` `SHA1` `服务端缺陷` `迁移`


**ReachFlow TPM 注册切换到 AK Certify（方案A）贯通（2026-09-20），过程中挖出并修掉 3 个服务端缺陷 + 1 个客户端缺陷。**

## 结论：AK 认证可用

客户端（分发内核 outer 树 commit `590073a`）注册时用 TPM 内持久化 AK 对 PCP 应用密钥做 `TPM2_Certify`（+ Quote，PCR `{0,2,4,7}` SHA-256），服务端（delivery commit `05cd0e0` 起）验签通过才建立 device binding。真机（AMD fTPM + Windows PCP + go-attestation）**端到端跑通**：三段式 `tpm-enrollment-challenges` → `tpm-enrollments` → `.../complete` 全部 201，绑定 ACTIVE，随后 `device-startup-leases` / `device-download-tickets` 签名请求全部 200，`verify-distribution` PASS。

## 关键事实：AK 签名是 RSASSA + SHA-1

- go-attestation（v0.5.1）的 AK 模板声明 `Sign = RSASSA/SHA256`，但本机 TPM 实际产出 AK 的 sign scheme = `RSASSA + SHA1`（实测三种签名头都是 `00 14 00 04`），且 Quote 内的 PCR 聚合摘要也是 20 字节 SHA-1。
- 用 AK 公钥在 .NET 里验签：SHA-1 通过、SHA-256 失败 → 证据自洽，问题在服务端假设过窄。
- 结论：**不能要求 AK 签名必须是 SHA256**。服务端改为接受 RSASSA 的 SHA-1/SHA-256 并按签名头选哈希，PCR 聚合按同一哈希算；SHA-1 时在 `hardwareRiskFacts` 加 `AK_SIGNATURE_DIGEST_SHA1`（assurance 仍是 `TPM2_CERTIFY_UNANCHORED`，不升格）。

## 三个服务端缺陷（都已修 + 已部署）

1. **AK 签名哈希过窄**（`TpmEvidenceVerifier.verifyRsaSignature` 硬要求 SHA256）→ 真机证据必被拒。修：接受 SHA-1/SHA-256（delivery `e294043`）。
2. **V63 迁移用 `CHAR(64)`，JPA 映射是 `varchar(64)`** → Hibernate schema validation 启动即失败（"wrong column type encountered in column [evidence_digest]"），**生产服务停机 6 分钟**。修：新增 `V64__align_tpm_digest_columns_with_entity_mapping.sql` 改类型（delivery `22b2f7b`）。教训：**迁移里的定长 CHAR 必须与实体映射一致**；A 侧只跑了单测没起服务，这个只有真启动才暴露。
3. **绑定存错 key id**：enrollment 把 **RFC7638 JWK thumbprint** 当成 `tpm_key_id` 存进 device_bindings，而运行时请求头里的 key id 是 **SPKI 的 SHA-256**（`TpmSigningProtocol.keyId`）。两者都是 43 字符 base64url，长得一样 → 注册成功、之后每个签名请求 401 `TPM_REQUEST_INVALID`。修：绑定 key id 用 `TpmSigningProtocol.keyId(spki)`，thumbprint 仍存 attestation 行（delivery `f00c4b9`）。

## 一个客户端缺陷

端口化后 `DeviceState` 版本 2→3 且新增必填字段 `tpmAkBlob`：老状态文件（v2）直接被 `load_or_create` 拒（"device state version is unsupported"），升级用户的 App 起不来。修：字段加 `#[serde(default)]`、接受 v2 并原地迁移到 v3、把刚创建的 AK 回写（outer `7922ce5`）；另 `--tpm-ak-stdin` 在 AK 为空时不能传（provider 对空 stdin 直接报 "TPM provider state is invalid"）（outer `27eabeb`）。

## 诊断手法（值得复用）

- 判决"哪个 key 签了哪个 attestation"：把 evidence 里的 AK 公钥解出 modulus，用 .NET `RSA.VerifyData(msg, sig, SHA1/SHA256, Pkcs1)` 逐个试 —— 一次就能区分"证据本身自洽但服务端哈希假设错"。
- 判决"服务端到底有哪条路由"：`unzip -p <fat jar> BOOT-INF/lib/…-api-contract-*.jar` 后 `strings` 提路径常量；比 HTTP 探测可靠（无鉴权时 401/400 会误导）。
- 生产排查入口：nginx access log 直接给客户端 UA 与路径（`ReachFlow-Core-Update-Host/0.2`）。


### `d2132749-af66-4769-b28a-2d2fbbe4e034`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-20T09:44:24.771Z`


**ReachFlow 客户测试包交付状态（2026-09-20 收盘）：版本 `0.2.0-ci.5.29`（AK Certify 认证版），激活码 `ZB7PT-BJ4RV-QLRRR-3FEAJ-3MSV7`。**

（本条是 Sagitta 自己整理的交付状态与实测证据，非涟漪原话。）

## 客户怎么拿到

- 打开 `https://delivery.zhiyutech.net/` → 输入激活码 → 下载个性化 `ReachFlowBootstrap.exe`（6,802,128 B，OSS 签名 URL）。
- **该码只用于下载，不绑定设备**；设备绑定（1 码 ↔ 1 把 TPM 公钥）发生在客户机器**首次激活**时。**绝不能用客户的码在别的机器上激活**；自测另开新码。
- 实测：handoff 201 READY、bootstrap 区间 GET 206（HEAD 403 是 OSS 对带 response-content-disposition 的签名 URL 不允许 HEAD，属正常）。

## 服务器状态（已按"只留最新能跑的包"清理）

- DB `distribution_platform`：`product_releases` 1（ci.5.29）、`release_artifacts` 4（BOOTSTRAP_TEMPLATE / ONBOARDING_CORE / INITIAL_SETUP / UPDATE_FULL，全 ALIYUN_OSS VERIFIED）、`device_bindings` 1、`installer_handoffs` 1。
- 清理掉 ci.5.24/5.26/5.27/5.28：16 artifact / 32 OSS 对象 / 46 行引用（清单与 SHA-256 在 `D:\workspace\archives\reachflow-*-to-delete-20260920-final.*`）。
- feed 单条 ci.5.29；nupkg 706,356,389 B（sha256 `b3de91be…`）线上 HEAD 200；留档 `/srv/reachflow/archive/ReachFlowCoreTest-0.2.0-ci.5.29-test-win-x64-full.nupkg`。
- 备份：`D:\workspace\archives\distribution_platform_pre_cleanup_20260920T171216.dump`（服务器 /tmp 也留一份）。回滚点：`/opt/distribution/distribution-pre-ak-20260920.jar`；**V63/V64 已应用，回退旧 jar 必须同时恢复数据库 dump**。

## 验证证据

- `out/reachflow-regression/20260920T170738348Z-5f4abf03/regression-result.json`：overall PASS（激活码→下载→UI 安装→TPM AK Certify 注册 ACTIVE→版本投影→更新链路→授权包下载）。
- 本机 `%LOCALAPPDATA%\ReachFlowCore` 装着 ci.5.29 并**故意保留**（-KeepInstalled），用于下一版验证原地升级。
- 代码：outer `590073a`/`7922ce5`/`27eabeb`/`87c9987`（**无远端**）；delivery `05cd0e0`…`ab8e329` 已 push origin/main。

## 遗留待决（notify nh-20260920-1d700a）

1. outer 分发内核无远端仓库，是否在 ZhiyuTech-team 下建仓托管。
2. 客户装机后如需远程排查，需要其 `%LOCALAPPDATA%\ReachFlowData\logs` 日志包。
3. 自签证书 → 客户机可能出现"未知发布者/SmartScreen"；生产上线换商业 CA（测试期不装证书是红线）。


### `510fee20-7a4c-4a2d-996e-8a8b427ce515`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-21T08:41:36.761Z`


**适用边界**：需要为客户/测试发放 ReachFlow 激活码时；或在数据库里核对某激活码状态时


**标签**：`reachflow` `激活码` `admin-api` `ssh隧道` `运维流程` `踩坑`


**生成 ReachFlow 激活码的固定流程（2026-09-21 实跑验证，脚本 `D:\workspace\exp\mint-activation-code.ps1`）**

1. admin 面不暴露公网，必须开 SSH 隧道：`ssh -N -L 18443:127.0.0.1:8443 -i C:\Users\cyan\.ssh\id_ed25519 admin@47.100.101.8`（先探 18443 端口再发请求，别盲等）。
2. `GET http://127.0.0.1:18443/_admin/csrf`，**必须用 `-SessionVariable` 接住 cookie**，再在下一步用 `-WebSession` 回带；返回 `{headerName:"X-XSRF-TOKEN", token}`。
3. `POST /api/v1/products/abb4ca71-ead2-455f-a391-620418dc99b9/channels/40bd4570-e989-423c-9b7a-7c30c67710ad/activation-codes`，body `{}`，带 CSRF 头 + 一个新的 `Idempotency-Key`。成功返回 **201**，字段 `activationCode/generatedAt/productId/channelId`。明文只打印给涟漪，不写日志不落仓库。
4. 用完立刻杀隧道进程。

**核对激活码状态的关键坑**：`activation_codes.code_digest` **不是明文的 sha256**，而是 `HMAC-SHA256(downloadTicketHmacKey, 明文)`（`ActivationCodeIssuer.digest()`）；明文本身也是 `HMAC-SHA256(activationCodeDerivationKey, publisherSubject\0productId\0channelId\0idempotencyKey)` 取位编码成 25 字符（字母表 `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`，无 I/O/0/1）。所以**从数据库侧无法用明文反查行**——要认领哪一行，只能靠 `created_at` 与 API 返回的 `generatedAt` 精确对齐（可到微秒），不要试图用 sha256 去比对 digest（我第一次就这么错了）。

**状态机**：`ISSUED`（已生成未下载）→ `DOWNLOAD_CLAIMED`（已换 handoff/下载过）→ `REDEEMED`（激活绑定完成）。注意**激活要求码先处于 `DOWNLOAD_CLAIMED`**（`TpmEnrollmentFacadeImpl.activatableCode` 强制），且 `InstallerHandoffFacadeImpl` 对同一码复用已有 handoff（重取 handoff 只等于重新下载，不重新定界）。1 个码 ↔ 1 台安装（1 次绑定）；**绝不能用客户的码在自己机器上激活**。


### `d8a1bc77-55b0-4f36-a18a-6c72d29dcb13`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-21T08:52:16.607Z`


**适用边界**：客户在 delivery 下载页点「获取专属安装包」后看到「操作失败，请稍后重试。」；或排查"服务端一切正常但客户端说失败"类问题时


**标签**：`reachflow` `delivery` `下载页` `前端` `浏览器兼容` `randomUUID` `排错方法` `客户阻塞`


**delivery 下载页「操作失败，请稍后重试。」根因 = 客户浏览器不支持 `crypto.randomUUID`（2026-09-21 实证定位）**

**症状与证据链**：
- 客户在 `https://delivery.zhiyutech.net/` 输激活码点下载 → 页面提示「操作失败，请稍后重试。」
- nginx access.log 里**完全没有任何失败的 handoff 请求**（当天只有 1 个 500、1 个 409，都在 app 的 tpm-enrollments 路径上，与下载无关）→ 请求压根没发出去
- 同一时期有三次 `GET /`（UA=`Chrome/87.0.4280.88`）后面**没有任何后续请求**，页面加载完就再无动作
- 线上 bundle `/assets/index-J1h6fzQW.js` 实测包含 `crypto.randomUUID()`（源码 `web-ui/src/device-flow.ts`：`requestInstallerHandoff(input, crypto.randomUUID())`），且该 bundle 里**没有**任何现代语法（`??=`/`||=`/`&&=` 均 0 处），也没用其它晚于 Chrome 87 的 API → **页面能正常渲染，只在点击那一刻抛 TypeError**
- 点击处理器的 try 块把异常交给 `safeError(error)`，`errors.ts` 的映射表查不到（TypeError 没有 `code`）→ 落到兜底文案「操作失败，请稍后重试。」

**关键认知**：`crypto.randomUUID` 是 **Chrome 92 / Edge 92 / Firefox 95 / Safari 15.4** 才有的 API。Chrome 87 是 2020-11 的版本，没有它。**这类"运行时缺 API"不会让页面白屏**（不像语法错误），因此极难从截图看出来 —— 只看现象会误判成"服务端挂了"。

**排查方法论（可复用）**：前端报"操作失败"但服务端日志干净时，**先确认请求到底有没有发出去**（看 access.log 有无对应条目），再去看**前端兜底文案的触发条件**（读 `errors.ts`/调用点），最后**抓线上 bundle 反查用了哪些晚期 API**。不要停在"服务端健康"就以为没事。

**修复方向**：① `crypto.randomUUID` 加降级（`crypto.getRandomValues` 手搓 UUIDv4）；② 页面加载时做能力检测，直接提示「浏览器版本过低，请用最新版 Edge/Chrome」；③ `errors.ts` 兜底文案带上错误摘要/HTTP 状态码，避免不可归因的静默失败。临时绕行：让客户改用系统自带 Microsoft Edge 打开。


---

## 域：`projects/reachflow/merge-history`（1 条）


### `f7817d47-413b-427e-b65e-5a395a17b655`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T06:00:31.289Z`


**适用边界**：恢复 ReachFlow 交付线工作时；需要在 app 仓库里找分发内核（启动器/引导器/TPM/打包脚本）源码时


**标签**：`reachflow` `分发内核` `subtree` `结构合并` `faf3e57` `两棵树` `组装关系`


**ReachFlow 分发内核已统一进 app 仓库（2026-09-27 完成，替代此前"两棵树"结构）**

## 变更结果（commit `faf3e57`，已在远端 `demo-windows-fixes`）
- 以 `git subtree` 把外部 Launcher 目录的分发内核（57 个提交、85 个跟踪文件）**连完整历史**导入 **`platform/distribution-core/`**，其中含 `update_host`（启动器）、`bootstrapper`、`onboarding_core`、`tpm-attestation`、`runtime_supervisor`（内核侧 `ReachFlowCoreRuntimeSupervisor`）、`debug_panel`、`debug_service`、`server`、`scripts`（含 `build-windows-core-distribution.ps1` 打包脚本）。
- 删除了 app 仓库里那份**从未参与任何已发布包**的旧副本：`platform/release/{update_host, bootstrap, onboarding_core, tpm-attestation}`。
- 删除了 `platform/release/scripts/build_windows_candidate.ps1`（依赖上述副本、冻结能力已被 `build_windows_payload.ps1` 覆盖、除自身无引用）。
- `platform/release/` 现在只剩应用侧：`runtime_supervisor`（**管家 `OutreachRuntimeSupervisor`**）、`scripts`、`runtime_dependencies/webview2`、`contracts`、`entrypoints`、`tuf`、`locks`、`components.lock.json`、`tradeflow_service.spec`。
- README 已改写说明"应用 payload 边界 + distribution-core"两段式结构与组装关系。

## 组装关系（不变）
`build_windows_payload.ps1` 冻结 → `assemble_app_payload.ps1` 组装 payload → `platform/distribution-core/scripts/build-windows-core-distribution.ps1 -AppPayloadDir <payload>` 打包装包。

## 验证范围（重要）
- ✅ 已核对：远端 = 本地 = `faf3e57`；外层 57 个提交在远端分支上可达（`87c9987` 是其祖先）；`distribution-core/` 与 `platform/release/` 的目录内容正确；全仓无指向已删路径的残留引用。
- ❌ **未做**：完整出包与端到端验证（涟漪 2026-09-27 明确"先不验证"）。

## 现场遗留（可回收，别误删）
- `stash@{0}`：合并前的未提交改动（09-20 AK Certify 同步到旧副本的批次 + Tauri 生成文件），已 stash 保留未 pop。
- 本地分支 `backup/pre-merge-20260927-135650`（= 合并前 `ee21e6b`）。
- 本地标签 `backup/200112f-pre-webview2-untrack`（含 203MB WebView2 安装包 blob，占本地 `.git` 约 213MB）。
- 原外层树目录 `D:\workspace\zhiyutech\extracted\ReachFlow-Windows-Minimal-Distribution-Core-20260823` 仍在（源码已在 app 仓库，该目录仅存构建产物价值；它的 git 仓库是独立 repo，master @ 87c9987）。
- **该仓库 `origin` 的 fetch refspec 只配了 main**（`+refs/heads/main:refs/remotes/origin/main`），所以 `git fetch` 不会创建 `origin/demo-windows-fixes` 跟踪引用；比对远端请用 `git ls-remote --heads origin demo-windows-fixes` 取哈希，或用远端哈希直接验祖先关系。


---

## 域：`projects/reachflow/ops`（1 条）


### `c9ab4a84-2093-4fab-87a7-971a8e710d65`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-16T07:33:14.275Z`


**适用边界**：用 PowerShell 通过 ssh 向 Linux 主机投递多行脚本时；部署/运维脚本设计时


**标签**：`ssh` `powershell` `crlf` `base64` `部署` `生产事故` `健康检查`


**PowerShell 把多行脚本管道给 `ssh host 'bash -s'` 有两类坑；正确答案是 base64 走命令行参数。**

## 坑 1：here-string 带 CRLF → 远程每行尾多一个 CR

PowerShell here-string 保留 CRLF，管道过去后 bash 每行的最后一个参数都带 `\r`。
实测：`curl -s -m 5 http://127.0.0.1:8082/management/health` 变成 URL 结尾带 `\r`
→ **curl 退出码 3（URL malformed）、无任何输出**，而前面的 `systemctl is-active` 照常打印 `active`，
**看起来像"脚本正常但某个命令莫名失败"**。有 `set -e` 时直接中断。

## 坑 2：即使归一化成 LF，"stdin 当脚本"仍与"命令行参数"行为不同

归一化 CRLF 后**依然失败**：
- `curl …` 单独一行 → 退出 3、无输出
- `curl …` 后面再加一行 `echo done` → **正常返回 JSON、退出 0**
同样的文本、同样的主机，只因"是不是最后一行"而结果不同。根因未完全定位（bash 从 stdin 增量读脚本与子进程 stdin 继承的交互），但**结论足够：不要用 stdin 投递脚本**。

## 正确做法

```powershell
function Invoke-Remote {
    param([string]$Script)
    $normalized = $Script -replace "`r`n", "`n"
    $encoded = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($normalized))
    $out = ssh -o BatchMode=yes $Target "echo $encoded | base64 -d | bash" 2>&1
    ...
}
```

base64 是纯 ASCII 载荷 → 同时免疫 CRLF、引号地狱、控制台编码（GBK）三重问题。
**这也验证了此前记忆里"多层嵌套用 base64 避免 pwsh 引号地狱"的结论，并且适用范围比原先以为的更广。**

## 部署脚本顺序（血的教训）

同一次部署里还有一个更严重的错误：脚本**先 `systemctl stop`，之后才做可能失败的步骤**（env 编辑用了不带 sudo 的 `grep` 读 root-only 文件 → permission denied）。
结果：`set -e` 中断，**jar 已换、服务却停着 → 生产真实宕机约 2.5 分钟**，靠事后核对 `systemctl is-active` 才发现。

**规则**：
1. 所有非破坏性步骤（备份、改配置、装 worker）**必须在停服务之前**做完；
2. **换 jar 是最后一步**，紧随其后立刻 start；
3. 加 `trap 'sudo -n systemctl start <svc> || true' ERR` 兜底；
4. 部署脚本自己**必须验证服务已起来**（健康检查 + `systemctl is-active`），不能只看命令退出码。

## 一个相关的误导

不要用"返回 404"判断新端点是否注册——本项目里"handoff 不存在"本身就返回 404（`RESOURCE_NOT_FOUND`），和"路由不存在"难以区分。
**正确判据：与一个已知存在的同级端点对比响应体**（本次 `/initial-setup` 与 `/onboarding-core` 返回完全相同的 `RESOURCE_NOT_FOUND`，而乱写的路径返回 `UNAUTHENTICATED` → 证明新端点已挂载）。


---

## 域：`projects/reachflow/security-review`（2 条）


### `90135bec-d677-401c-ae4c-634830e49d94`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-13T16:27:00.320Z`


**适用边界**：ReachFlow 安全审查报告（reachflow-security-review-20260911.md）的处置范围界定


**标签**：`reachflow` `安全审查` `P1` `范围界定` `涟漪判定` `待补`


## ReachFlow 安全审查的处置范围：涟漪 2026-09-14 判定「已否掉大部分 P1」

**涟漪原话**：「6 个 P1 我之前已经给你否定剩一个 p1 一个 p2 了，别的都不需要处理了」（2026-09-14）。

**含义**：
- 报告里列的 **6 个 P1，其中 5 个已被涟漪否掉**（判定为不需要修 / 不在接受范围内），**只剩 1 个 P1 + 1 个 P2 需要实际处理**，其余 P2/P3 全部不处理。
- 因此该报告的**风险清单不能整表当作待办**：恢复这条线时不要按「P1 全修」推进，必须先确认剩下的那一对条目。
- ⚠ **具体是哪 1 个 P1、哪个 P2 未在本条记录中落定**（涟漪是在上下文已被压缩前的对话里说的，当时的筛选明细没有落档到记忆库；本次只抢救回"数量"这一事实）。恢复工作时需向涟漪确认具体条目，或查找当时的评审记录。

**已知的独立事实（不依赖上面那对条目）**：
- 报告基于 09-13 15:45 的 delivery 工作树；之后新增的 LOCAL_DISK 分发面（`/api/v1/local-artifact-uploads` 上传路由、`/artifact-objects/` secure_link 直出、签名密钥落在服务器配置）**未被报告覆盖**。若那一对剩余条目涉及下载链路，需要把这块补进范围。
- 报告 P2-01「nginx 限流按 `$server_name`、全站共享桶」**已被修复**：commit `18efa3f fix(nginx): isolate API rate limiting per client source`（改按 `CF-Connecting-IP` 分层）。此条不再成立。
- 涟漪 09-14 同时指示：ReachFlow 这条线**暂停**，先完成软著申请（已把任务 tsk-20260913-b81387 标 blocked）。

**任务侧对应**：tsk-20260913-b81387（分发链路安全性审查）blocked，blocked_reason 记录了报告已完成的事实与两处待补增量。


### `6e371dd9-923c-4d13-be41-457d71c4c8ff`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-13T16:30:18.482Z`


**适用边界**：ReachFlow 安全审查的处置决策；恢复该线时按此范围执行，不要重开已划掉的条目


**标签**：`reachflow` `安全审查` `P1定性` `P2-01已修` `P1-04待改` `收工`


## ReachFlow 安全审查：涟漪 2026-09-14 逐条定性（6 个 P1 定论 + 剩余范围）

**涟漪原话**：「6 个 P1 我之前已经给你否定剩一个 p1 一个 p2 了，别的都不需要处理了」。本次补全了逐条明细与理由。

### P1 逐条定性

| 条目 | 涟漪定性 | 处理 |
|---|---|---|
| P1-06 发布链 provenance（candidate 无 CMS/Authenticode 验证） | 「小作坊有身份就能提交，不用管」 | **划掉** |
| P1-03 激活码/handoff 无 TTL | 「激活码是永久凭证；**卡的是使用不是下载**」 | **不设 TTL，保留现行设计，不动** |
| P1-01/P1-02 客户端签名自验证（Setup/Bootstrap） | 前提是「需先拿下服务器/发布链」→ 不考虑 | **划掉** |
| P1-04「TPM 绑定不是硬件证明」 | 「不再做这个声明，按现行实现来」 | **改为准确表述（唯一实质待办）** |
| P1-05 TUF 密钥在线单阈值 | 前提是「需应用主机被攻破」→ 不考虑 | **划掉** |

**P1-03 的澄清（重要，防止日后重复提）**：报告说「泄露后可在首次绑定前长期重取 handoff」——但重取 handoff 只等于**下载**；涟漪定义的控制点在**使用侧（激活/绑定）**，而报告自己确认使用侧是好的（首次完成后 handoff BOUND、后续要求 TPM、绑定后重放边界较好）。故此项按设计保留，**不是缺陷，不要重开**。

**通用口径（涟漪对 ReachFlow 安全的一贯判断标准）**：不考虑「需要先攻破主机/服务器/发布链才能利用」的风险；不过度设计。

### P1-04 的落地位置（涟漪已扫出，改这些）

现行实现早已是「TPM 内生成 P-256 签名密钥 + 公钥注册 + 请求签名验证」（服务端 `V58__replace_tpm_enrollment_with_signing_key.sql`、`V60` 注释明确 "retired attestation evidence"），但**客户端/文档侧仍有旧的硬件证明架构描述**：

1. `ReachFlow-分发渠道-CI与Windows协作说明-2026-08-26.md`：L65「Windows TPM 绑定」；**L77（最严重）**整段描述已被废弃的 attestation/quote/EKCert 链（含 `OBSERVED_UNVERIFIED`/`EK_CERTIFICATE_MISSING`/`EK_CERTIFICATE_UNVERIFIED`）；L85 发布流程同样措辞。
2. `scripts/scenario-simulation.md` 第 1 节：把激活写成「服务器三阶段 TPM 绑定（challenges → enrollments → complete）」——旧链路。

改法：改为现行实现的准确表述，并**标注这是 v0.6.x 之后的架构、旧描述已废弃**，避免后人照旧文档排查。

**尚未扫的范围（恢复时先做）**：客户端 GUI 文案（onboarding/debug panel 界面字符串）、产品 README/对外说明、`D:\workspace\exp\` 下的报告文档。

### 剔掉划掉的之后，只剩两条值得动

1. **P2-01 nginx 限流全局共享桶** —— ✅ **已经修好了，不需要再动**：delivery commit `18efa3f fix(nginx): isolate API rate limiting per client source`（2026-09-13）。改成 `map $http_cf_connecting_ip $distribution_client_key` + per-source `limit_req_zone`，并保留全局桶作第二层兜底、新增 feed 桶与 `limit_conn`。报告里「按 `$server_name`」的描述已过时。
   （背景：公网入口是 Cloudflare Tunnel → nginx 看到 `remote_addr` 恒为 127.0.0.1，所以必须用 `CF-Connecting-IP` 而非 `$binary_remote_addr`。）
2. **P2-07 线上 3 条旧 binding 仍是 `OBSERVED_UNVERIFIED`、key 状态为空** —— 事实告知性质：不是所有设备都进了新签名协议。不影响测试，但**对外口径要留余地，不能宣传「全量已切换」**。

其余 P2（handoff secret 落盘/日志脱敏、signed URL TTL 内可转发、审计追溯、`CustomerOutreach` 命名空间隔离、卸载 best-effort、TUF 回滚保护）按涟漪口径（本机权限攻击者 / 运维架构 / 不过度设计）**均不处理**。

**收工指令**：涟漪 2026-09-14「你记录一下然后今晚就收工」——本线暂停，任务 tsk-20260913-b81387 保持 blocked。


---

## 域：`research/lmy-diffusion-accel`（1 条）


### `7c2e7b4e-e70a-4fae-9f8c-eefcccc1a0ac`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T04:26:27.781Z`


**标签**：`research` `lmy` `diffusion` `acceleration` `FORA` `TCC` `FLUX`


科研任务启动（2026-08-30 涟漪指派，我是主要推进负责人）：对齐同伴 lmy 的"扩散模型少步采样推理加速"研究（/data3/lmy@164 服务器，经 macmini 跳板 ssh -J macmini school-164）。已摸清：基础=EOC（ACM MM2025 Error-Optimized Cache）；主方法线=TCC/TCC2D + acceleration correction（E-O2，paired reference-conditioned affine calibration：v_s=p_s-p_(s+1)、a_s=v_s-v_(s+1)、centered affine Procrustes RS 映射写回 final guided epsilon）；结果=FORA N2 raw FID 6.87 → 组合 4.39（256，当前最好）；DiT-512 验证 4.89（8-29）；FLUX 迁移中（latency 32.85→17-19s，8-30 在跑）；论文方向 novelty table（8-22）。近一月主线：7-28 reviewer → 8-08~13 TCC2D piecewise → 8-21/22 轨迹加速+novelty → 8-24 总结文档 → 8-26/27 Phase3（stateful/fullanchor）→ 8-28 crosssetting → 8-29/30 FLUX。关键文档已拉回 D:\workspace\research-lmy-20260830\。待办：等 codex 综述/探查报告 → 汇总对齐涟漪 → 规划帮忙路径。
