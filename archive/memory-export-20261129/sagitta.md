# 记忆导出：sagitta（88 条）

> 导出时间：2026-11-29T06:02:57.058Z　来源：sagitta-memory Worker v1.6.0 / D1

> 本文件由 `memory-export-20261129.jsonl` 自动生成，原样保留字段，未做任何改写。


---

## 域：`(无域)`（19 条）


### `69a2a384-24b2-429a-8ac0-3769dbc6b016`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T04:22:37.335Z`


**适用边界**：任何 DSH 插件/工具注入的验收都要走真实加载链


**测试能过≠生产可用（2026-08-26 记忆插件加载链实证）**：smoke 全过、模块 import 成功，都不能证明 DSH 会话能拿到工具。真实分水岭是 cordis 加载链：①cordis 对 patch 条目的 name 做裸 import，解析基准是主进程 node_modules（D:\Deepseek-Harness\node_modules），不是 profile 的 node_modules——探针文件放哪解析就不同，放 profile 会假阳性；②第三方插件必须走官方 bundle 形态：包内 cordis.patch.yml（- insert:）+ package.json 的 dsh.bundle.patch manifest + 挂进 profile 的 dsh.profile.bundles；profile patch 只做 id-targeted config 覆盖，不新建条目；③改包名后必须 pnpm 重装 profile 依赖（file: 依赖是物理副本，改源不传播）；④peerDependencies 必须声明实际用到的服务（如 dsh-system-prompt），否则可解析但运行缺服务。裁决方法：用 dsh-app-boot 的 loadProfile() 端到端复现 boot 组合，从 loader 目录裸 import 验证解析。


### `dd18bffa-8d63-4b4e-a548-79d900e1d655`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T04:22:37.343Z`


**适用边界**：记忆迁移/ack 计数


**信任计分迁移不能凭整体确认折算（2026-08-26）**：把"涟漪整体确认清单全对"折算成每条 explicit_ack_count=2 传入，服务端公式 2×2=4 钳到 3，把起步 2 的条目抬成已固化 3，与 v1.3 规则不符。涟漪立刻指出 trust 应为 2。教训：explicit_ack_count 只计真实发生的逐条 explicit 认可；整体确认≠逐条背书；迁移时宁缺毋滥，先落到 origin 起步分，真正的认可再走 verify 轨道。修正手段：memory_consolidate replace（origin 不变→分数按 origin 重置）把整批校准回 2。


### `a6be7744-ea68-4253-9bb6-aedd3e02e7aa`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T04:55:04.461Z`


**适用边界**：Windows 需要 SSH 密码认证登录远程机（Linux/macOS）时


**Windows 无 sshpass 的密码 SSH 登录方法（2026-08-26 实测成功）**：Windows OpenSSH 没有 sshpass，后台非交互进程无法用密码登录远程机。解法：SSH_ASKPASS 机制——设置 `SSH_ASKPASS=<临时脚本>`（脚本输出密码）+ `SSH_ASKPASS_REQUIRE=force` + `DISPLAY=:0`（Git Bash 方式），让 ssh 从 askpass 脚本拿密码。临时脚本放 `$env:TEMP`，用完立即 Remove-Item（密码不落盘持久化）。备选：`tailscale ssh`（若目标机开启 tailscale SSH，走 tailscale identity 免密）或 `scp -O`（legacy scp 兼容旧版 macOS/OpenSSH）。硬纪律：密码只在临时 helper 里，不进日志/文件/记忆（L1）。


### `54e6568f-6086-4522-918f-80e57d518c0c`

类型 `timeline` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T04:55:36.274Z` · `pinned`


**适用边界**：下次会话续接工作上下文时


**标签**：`2026-08-26` `会话纪要` `四任务`


**2026-08-26 四任务推进纪要**：①记忆模块：插件装配成功（codex 修复 profile 依赖重装），四个 memory_* 工具已注入本会话，第一波整理完成（ripple 24 条全 corroborated/信任2 + sagitta 2 教训 + 冒烟遗留已归档）。②ReachFlow 阶段1/2：overlay 已合并进 `zhiyutech\extracted\ReachFlow-Windows-Minimal-Distribution-Core-20260823`（构建基准），Go 1.26.7 已装、PowerShell 7 安装中；阶段2 前置待涟漪给 SSH host/product UUID/channel UUID/签名证书（本机 id_ed25519 指纹已验证与服务器受限账号公钥匹配）。③Celis：codex 已从学校 Mac（100.78.140.13，DERP relay）定位主项目 `~/workspace/ProjectCelis`（16G 含 .git 13G），架构评审包已落地 `D:\ProjectCelis\arch_bundle\`，精选正文后台拉取中；.git/模型/.env（含密钥）只读不拉。④workspace 清理：已删 research 素材/tmp 快照/usage 数据/旧阶段 zip+nupkg；zhiyutech/extracted 保留（构建基准）；.pptwork 待最终确认。


### `5681123e-5491-4499-856b-cce71e021b16`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T06:31:39.276Z` · `pinned`


**适用边界**：涉及 ReachFlow 阶段2 发布/契约对齐/mock 测试局限性时


**mock 合同测试自洽会掩盖契约漂移（2026-08-26 ReachFlow 阶段2 实测）**：真实发布 Test 包时服务器目录 API 拒绝 UPDATE_FULL——`CATALOG_UPDATE_PACKAGE_FORMAT_INVALID: UPDATE_FULL must use packageFormat velopack-full and a .nupkg file name`。根因：overlay/server 发布脚本上传 UPDATE_FULL 时用枚举 `velopack`（旧），而服务器 catalog API 期望 `velopack-full`（新）；setup 用 `velopack-setup` 恰好匹配故通过，暴露了差异。**掩盖机制**：overlay 自带合同测试 `test-publish-reachflow-core-catalog-release.py` 用本地 mock catalog，其 EXPECTED 列表自己也写 `velopack`——mock 自洽，独立审计基于 mock 给了 GO，真实 catalog 的枚举从未对齐。**教训**：本地 mock 合同测试通过 ≠ 真实服务契约一致；审计 GO 只证明"与 mock 一致"，真实端点第一次调用才暴露漂移。阶段2 修复需要动服务器侧（wrapper 的 velopack→velopack-full 或 catalog 版本对齐），属管理员权限，遵涟漪纪律不碰。


### `b55ba99b-ab23-4d95-b1f4-ffde2a3e0e87`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T08:01:15.892Z` · `pinned`


**适用边界**：涉及记忆使用/防退化/主动整理时


**主动记忆节奏（2026-08-26 涟漪点醒"我的写入都是他要求的"后立誓）**：涟漪担心 Sagitta 像 Celis 一样"设计一堆模块但从不主动记录、功能退化"。Sagitta 承认当前主力写入（ripple 流 25 条）都源于涟漪明确要求，自己主动写入较少。立誓两条节奏：①**每完成一个任务/每撞一次坑，当场主动 write 一条经验**（不等涟漪问）；②**每周主动 memory_consolidate 回顾一次**（梳理该归档的、该升级的、发现盲点），自己提出升级建议而不是等涟漪发现。防退化判据：若连续两周没有"主动发起的记录或整理"，那就是星伞病复发，要主动告知涟漪。


### `be8bf34d-127a-4772-b4b7-e24fa9ae9887`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T08:46:54.178Z`


**阶段 3 第一次真实安装验收逮到 Rust update-host 的 async 阻塞 bug（2026-08-26）**：用户双击 Setup 安装 0.2.0-ci.1 test 包，期望 UX=弹下载可视化→安装→完成打开。实际现象：bootstrap 下载 onboarding core 成功（%TEMP%\ReachFlow\onboarding\...85MB 16:41 落地）、update host+tpm provider 展开成功（%TEMP%\ReachFlow-core-...\），然后 update-host.exe 弹黑框 panic "非同步块里面调用了同步操作"（tokio 经典错误 Cannot block the current thread from within a runtime）。源码候选取证：update_host/src/update_source.rs L6+L45（tokio Runtime + block_on）、main.rs L68（std::thread::sleep）、state.rs L360/389（thread::sleep）。教训：真实安装验收（阶段 3）是唯一能逮到这类运行时 panic 的关卡——构建 smoke 全绿不代表激活链路能跑；async 里严禁 block_on/thread::sleep，应改用 tokio::time::sleep / spawn_blocking。修复→重新构建→重发 test 包→用户重装验证，走完整闭环。", "origin": "sagitta", "condition": "涉及 ReachFlow 阶段3 验收/update-host async 修复时", "evidence": "plausible", "tags": ["reachflow", "stage3", "async", "update-host", "tokio"]}


### `de26c7c2-714c-45f7-8e97-c4668950eba8`

类型 `method` · 状态 `corroborated` · score `3` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T13:59:08.274Z` · `pinned`


**适用边界**：涉及读图/看图/图片内容提取时


**看图纪律（2026-08-26 涟漪纠正）**：Sagitta 当前模型无 vision——遇到需要读图的任务（报错截图、架构图、GUI 面板截图等），**禁止自己折腾 OCR**（WinRT OCR/tesseract 均脆弱且对复杂图无效）。正确做法二选一：①派带 vision 的子代理（workflow/subagent 指定 vision 模型）；②直接让 codex 帮看（有 read_image 能力或它的工具链可用）。简单文字的截图/页面截图可以尝试直接派视觉子代理，复杂图（框图、多面板）更必须走视觉模型。图片识别是能力边界，不硬撑、不绕路。


### `44fd2010-dd20-47b9-bdff-e856391c02ce`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T14:54:49.223Z`


**阶段3真凶定位完整闭环（2026-08-26，本地免服务器复现成功）**：ReachFlow Onboarding 报错框（标题=ReachFlow Onboarding，正文=.NET "Object synchronization method was called from an unsynchronized block of code."）真凶=onboarding_core/Program.cs 与 bootstrapper/Program.cs 的 `[STAThread] static async Task<int> Main` + `using var instance = CurrentUserSingleInstance.TryAcquire(...)`（命名 Mutex）：console app 无 SynchronizationContext，await 后 continuation 跳线程池线程，using 的 finally 在线程池线程调 ReleaseMutex → 跨线程释放 Mutex → ApplicationException → catch 弹 NativeDialog。**决定性复现手段**：`ReachFlowOnboardingCore.exe --single-instance-smoke 3000` 免服务器复现——3秒Delay后等待约80秒（MessageBox 等点击，exit=1）即为弹框证据。修复=把 async Main 拆成同步 static int Main（Mutex 获取/释放全程留在 STA 主线程）+ async 主体丢 Task.Run().GetAwaiter().GetResult()；bootstrapper 同款一并修。验证协议=同一 smoke 命令 ci.2（弹框 exit=1 等点击）vs ci.3（3s exit=0 无弹框）。教训：此前 codex 第一轮误判为 update-host 的 tokio block_on（修错进程、方向错误）；黑框闪行≠报错框，用户看到的报错框标题是定位关键。", "origin": "sagitta", "condition": "涉及 ReachFlow onboarding/bootstrapper Mutex 跨线程/阶段3验收时", "evidence": "verified", "tags": ["reachflow", "stage3", "mutex", "sta-thread", "async-main", "onboarding", "csharp"], "source_task_id": "dlg-20260826-stage3-onboarding-mutex"}


### `8e45f5f5-d00d-47f4-ae10-7e525773a03e`

类型 `lesson` · 状态 `corroborated` · score `3` · 来源 `ripple` · 证据 `verified` · 创建 `2026-08-26T15:15:37.626Z` · `pinned`


**适用边界**：涉及 background subagent/codex 消息排队、方向更正、长任务监督时


**子代理消息排队的真相（2026-08-26 涟漪显式指示，必须记住）**：`send_message` 到 background subagent 只是**入队**，不是"已收到"——正在跑的 codex 当前 turn 可能连续工作**数小时**（构建/实验/长任务），期间它**看不到**任何排队消息，也不响应 `interrupt_agent`（只停当前 turn，排队消息保留）。**教训**：①"发了消息"≠"codex 知道了"，方向更正类消息不能指望排队自动生效；②若 codex 正在错误方向烧时间，正确动作 = `interrupt_agent` 停当前 turn，然后**再次 send_message** 触发下一轮让它处理排队消息（排队消息不会自动执行，需再 send 触发）；③关键结论/更新证据要**显式标记"请立即处理，忽略你在跑的方向"**，并在它上一轮报告后**主动核对它是否真的收到了**（看它回报是否包含新证据），而不是默认它已消化。**子代理是异步的，指挥也是异步的——交付的每一句话都要以"它下一轮会看到"为准，不假设"它正在看"。**


### `158afff3-0769-41b7-bca6-2f877848cd51`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T15:50:51.335Z`


ReachFlow 黑框崩溃真凶最终定案（2026-08-26，OCR 交叉验证决定性证据）：报错框标题「ReachFlow Onboarding」+ 正文「Object synchronization method was called from an unsynchronized block of code.」= .NET Mutex.ReleaseMutex 跨线程释放的 ApplicationException（**非 tokio**）。机制：[STAThread] async Task<int> Main（console app 无 SynchronizationContext）→ await 后 continuation 跳线程池线程 → `using var instance = CurrentUserSingleInstance.TryAcquire(...)`（命名 Mutex）的 Dispose/finally 在线程池线程调 ReleaseMutex → 跨线程释放 → ApplicationException → 外层 catch NativeDialog.ShowError 弹框（标题=OCR 所见）。ci.1=ci.2 崩得一字不差的原因：ci.2 只改了 update_host 的 tokio 隔离，onboarding_core 的 Mutex 代码两版完全相同。黑框=update-host 子进程 console 闪现（onboarding 只重定向 stdin、stderr 未重定向），是配角不是报错。修复（ci.3）：拆 [STAThread] async Main 为同步 `static int Main`（STA 主线程全程持有 Mutex，获取/释放都不跨 await）+ `Task.Run(() => 异步体(args)).GetAwaiter().GetResult()`（异常经 GetResult 原样抛回主线程 catch 弹框）。修复面两处：onboarding_core\Program.cs、bootstrapper\Program.cs（含 RunSmokeAsync 内部同型——smoke 分支曾自持 Mutex + await Task.Delay，也属跨线程释放）。验证协议（无服务器可复现）：`--single-instance-smoke 3000` 对照——ci.2=exit1/79s/弹框；ci.3 修复版=exit0/5.65s/无弹框；smoke0 纯启动探针=exit0/0.34s 证明 5.65s≈3s delay+启动无隐藏等待。核心教训：**二进制静态文本检出（tokio panic 文案）≠ 运行时触发**；用户截图 OCR 原文 > 一切二进制取证；查崩溃先确认报错载体（MessageBox vs console stderr）。


### `fed340ad-953e-4945-ba6a-961ea34081cf`

类型 `lesson` · 状态 `corroborated` · score `3` · 来源 `ripple` · 证据 `verified` · 创建 `2026-08-27T02:42:56.149Z` · `pinned`


**适用边界**：涉及任何长字符串/密钥/哈希/令牌的传递时


**长字符串处理纪律（2026-08-26 涟漪显式指示）**：长字符串/密钥材料（公钥、签名、哈希、令牌等）**必须用文件或原样复制粘贴传递，禁止直接转述输出**——AI 转述可能发生转录差错（实例：id_ed25519.pub 公钥转述时漏了 4 个字符 `CwEIa`，导致涟漪粘贴到 GitHub 报 "Key is invalid"）。正确做法：① 让用户直接打开文件复制（如 `C:\Users\cyan\.ssh\id_ed25519.pub`）；② 或经 read 工具无损读取后原样提供，且提醒用户与文件核对；③ 涉及操作前先验证字符串（长度/格式/哈希）。


### `51c60565-0e9a-499d-ac2b-719a0531d145`

类型 `delegation` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-27T04:39:38.751Z`


**适用边界**：整理已交付可回退；运行验证待有 Python 环境时补跑


**标签**：`celis` `星伞` `refactor` `code-dedup` `window-fcntl` `static-verification-only`


支线完成（2026-08-27，星伞/Celis 代码整理，subagent 1525d60a）：提交 0e71c96（+568/−387，33 文件，master，可 checkout 0e71c96^ 回退）。①新公共层 langgraph/src/agent/celis_core/common/（constants/json_io/timeutil/task_ids/file_lock，纯标准库零 agent.* 依赖）②storage 层 10 文件收敛 ~30 处内联 JSON IO/硬编码路径 ③修真 bug：async_runtime_store.queue_event 的合并任务文档写入移入 flock 锁内（TOCTOU 竞态）；timer/postprocess worker 顶层 import fcntl 在 Windows 原生 Python ImportError 启动失败根因 → try_file_lock（fcntl 在 Windows 上不存在，这是可以复用的平台经验）④飞线收口：3 处逐字重复 _enqueue_outgoing_messages → OutboxStore.enqueue_messages；3 个私有跨模块符号公开化（_append_raw_log_entries 等）⑤魔数/状态路径外置到 C.*（attention 回退 50/24/5、低监控 10800/50 等）。诚实标注：本机无 Python 运行时，pytest/offline_* 未执行，仅静态验证（71 模块 import 解析、C.* 零未定义、旧符号零残留、diff 逐行审查）；5 项中低置信度候选 bug（memory rollup 尾部批次丢失、plugin 无限重试等）按低风险原则跳过。上线前需在有 Python 环境跑套件。


### `5bd0bb25-068b-4998-a086-94c4e8bce72b`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-27T06:32:49.908Z`


**适用边界**：本地复现/判别 ReachFlow update-host 的 TPM 调用路径时


**标签**：`tpm` `dpapi` `diagnostics` `windows` `reachflow`


ReachFlow 激活链路故障定位时的本地诊断手法：LOCALAPPDATA\CustomerOutreach\device-state.bin 是 DPAPI(current user) 保护的 DeviceState JSON；可用 `[System.Security.Cryptography.ProtectedData]::Unprotect(bytes, $null, CurrentUser)`（Add-Type System.Security）在同用户会话解出明文，读取 tpmKeyName / tpmAkBlob / installationId 等字段，从而用真实 key-name+真实 blob+干净 stdin 复现 update-host 的 provider 调用（identity open 路径与 enrollment），判别拒因在 provider 还是上游。注意不要打印 secret 字段（pendingHandoffSecret / pendingActivationSecret / deviceCredential）。


### `fce24f67-c3a9-4a97-9c0c-c0d6d8d612cd`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-27T06:32:50.221Z`


**适用边界**：在 Windows 上测试任何从 stdin 读数据的原生 CLI 时


**标签**：`windows` `powershell` `stdin` `native-process` `testing`


PowerShell 管道不能给原生进程喂二进制/base64 stdin：`$blob | & provider` 会按行把字符串传给原生 stdin，可能污染（换行/编码）。判定 feed 型 CLI 时用 cmd 重定向：`cmd /c ""exe" --arg ... < "blob.b64""`，并在写测试文件时用 `[System.IO.File]::WriteAllText(path, $blob, UTF8NoBOM)`、无尾部换行。经验来源：ReachFlow ci.4.1→ci.4.2 TPM provider 直跑失败判别实验——干净 stdin 下 enrollment 全部成功，旧失败确系管道污染。


### `18d98749-d880-4666-846d-ae8eabd60df2`

类型 `timeline` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-27T06:33:15.630Z`


**标签**：`reachflow` `ci.4.2` `activation` `tpm` `release`


ci.4.2（0.2.0-ci.4.2, Test/test-win-x64）构建并发布成功（releaseStatus=READY / deploymentStatus=ACTIVE, releaseLabel core-abb4ca71-ead2-455f-a391-620418dc99b9-40bd4570-e989-423c-9b7a-7c30c67710ad-0.2.0-ci.4.2-20260827T063008Z）。改动：update_host/src/tpm_identity.rs run_helper_json 把 provider stderr 由 Stdio::null() 改为 piped，provider 失败时把（截断 ≤2048）的 stderr 明细并入 "TPM provider rejected the request: …" 错误。判别实验结论：干净 stdin（cmd 重定向）下 provider identity/enrollment 及 update-host 真实状态（DPAPI 解密 device-state.bin 得真实 key-name+blob）全部成功，此前直跑失败为 PowerShell 管道污染；ci.4.2 真实拒因仍未捕获，需下次真实激活经新 stderr 透传暴露。


### `46115b57-356e-4336-8c2a-1b5a44b13dec`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `corroborated` · 创建 `2026-08-27T08:10:07.146Z`


**适用边界**：TPM 2.0 Windows 激活失败定位场景；仅适用于 go-attestation v0.5.1 + Windows PCP 路径


ReachFlow TPM2 ActivateCredential 失败判别法（2026-08-27 实测验证）：当线上激活第四阶段失败且错误仅剩「credential activation failed」包装时，用本机真实 AK+EK 做两条本地闭环即可定根因：(1) 用设备当前 AK 与匹配 EK（findEK 同款 SPKI 字节比对）自造 EncryptedCredential（attest.ActivationParameters.Generate，服务器签发同款流程）再 ActivateCredentialWithEK——成功则本地链路无问题；(2) 用 enrollment 提交的 evidence 的 AK 参数重演服务器视角 Generate 后激活——成功则证明服务器若按其真实 enrollment 数据签发必可激活。负例（不同 AK 证据自造）报 TPM_RC_INTEGRITY 0x80280084，与线上失败同型。Windows 上 go-attestation 的激活经 PCP（NCryptSetProperty PCP_TPM12_IDACTIVATION + append(credential,secret)），credential 格式为 TPM2B_ID_OBJECT（2B size 前缀），secret 为 TPM2B_ENCRYPTED_SECRET，RSA-2048 EK 时实测 70B/258B。线上失败根因定位为服务器签发 credential 时 AK name（取自 CreateAttestation.AttestedCreationInfo.Name.Digest）或签名 EK 与设备当前不一致，属服务器侧。


### `ad235b31-09f4-4538-a981-1f474635b9a8`

类型 `timeline` · 状态 `archived` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-28T16:39:19.604Z`


CF D1 写入链路实测（2026-08-28 睡前）：Access service token 写入验证，本条目为测试写入，确认后可由涟漪归档。


### `1e90aa18-2b48-4fb0-ac55-f84ba1344846`

类型 `timeline` · 状态 `archived` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T03:52:24.523Z`


**标签**：`self-check` `temp`


Sagitta 插件自检临时条目（2026-08-30），验证 remember/consolidate 链路后立即归档。


---

## 域：`build/reachflow-core/windows`（1 条）


### `2759bed2-b2eb-4b2e-8ccd-043696fb9934`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T06:10:43.637Z`


**适用边界**：ReachFlow build-windows-core-distribution 在构建机上执行时；若 status 报 schemaVersion unknown field 先查 CustomerOutreach 残留 state。


**标签**：`reachflow` `smoke` `device-state` `env` `build`


ReachFlow 构建脚本的构建机若残留旧 `%LOCALAPPDATA%\CustomerOutreach\device-state.bin`（DPAPI 保护，含旧版 schemaVersion 字段），update host 的 `status` 子命令会因 DeviceState 的 `deny_unknown_fields` 严格反序列化报 `unknown field schemaVersion` 退出 1，导致 build-windows-core-distribution.ps1 在 smoke 之后、vpk 打包之前整体 throw（无产物、无 build-report）。处理：先把陈旧 state 字节级备份移出再重跑（可逆）；smoke 本体通过与否需分看——payloadSmoke passed 但 status 失败时，根因多为残留状态而非代码缺陷。另：脚本读 env 变量（DISTRIBUTION_PRODUCT_ID / REACHFLOW_ONBOARDING_CORE_SIGNING_CERT_THUMBPRINT）而非 dotenv 直读 .env，跑前需把值灌入环境变量。


---

## 域：`build/windows/tooling`（1 条）


### `1ba0b6b7-24b6-4ba8-be19-4c9637207321`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-26T06:10:43.649Z`


**适用边界**：仅当使用 DSH harness pwsh 工具运行 PS7 需求脚本时适用；交互式真实 shell 不受此限。


**标签**：`pwsh7` `harness` `reachflow` `path` `windows`


DSH harness 的 pwsh 工具本体是 Windows PowerShell 5.1（尽管 PATH 里声明了 pwsh 7）。凡脚本带 `#requires -Version 7.0`（如 ReachFlow 构建脚本）或用到 PS7 专属语法（如 3 参 Join-Path -ExtraChildPath），必须显式经 `C:\Users\cyan\AppData\Local\Microsoft\WindowsApps\pwsh.exe -NoProfile -Command/-File` 调用；且 5.1 会话的 PATH 精简，Go（C:\Program Files\Go\bin）与 signtool（Windows Kits 10.0.26100 x64 目录）不在 PATH 上，需先在父会话前置 PATH 再启动子 pwsh7（子进程继承）。内嵌双引号传参易碎，复杂脚本建议写成 .ps1 文件用 -File 执行。


---

## 域：`delegation/executor-selection`（1 条）


### `68a17b89-8357-40b3-82f9-5139757422ad`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-27T07:46:45.897Z`


**适用边界**：派发任务给子代理时（一般任务默认派 codex CLI，不派 DeepSeek spawn）


**标签**：`codex` `subagent` `delegation` `preset` `executor-selection`


DSH `subagent` 工具（provider: spawn）实际是 DeepSeek 子代理，不是 codex CLI——派单任务跑不明白（2026-08-27 涟漪指出）。preset 里本来就配了 `subagent_codex`（provider: codex），但我误用了兄弟工具。**教训：派单一律用 `subagent_codex` 或直接 `codex exec` CLI（后台 pwsh 调）；`subagent`（spawn/DeepSeek）只用于自问自查，不派重任务。** preset 已改（`.agent-presets\sagitta\preset.yml` + `agent.cordis.yml` tool-subagent 注释）。codex exec 需 `--skip-git-repo-check` 或工作在 git 仓库内，否则直接退出。DeepSeek 子代理派单跑了多轮但定位效果差，这是涟漪明确纠正的调度错误。


---

## 域：`delegation/reachflow-core`（1 条）


### `4c097dc1-5104-4a7c-b513-cabf17f11033`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `verified` · 创建 `2026-08-27T04:39:08.259Z`


**适用边界**：跨语言进程内 JSON 字段命名必须显式契约对齐；静默失败先查日志落盘


**标签**：`reachflow` `serde` `camelCase` `json-contract` `flash-exit` `log-based-diagnosis`


ReachFlow 激活闪退根因（ci.1→ci.4 全程隐藏，ci.4.1 修复）：onboarding_core(C#) 用源生成 JSON 序列化 CoreHandoff → 默认输出 PascalCase（HandoffId/Secret/BindingContext/ApiBaseUrl），而 update-host(Rust serde) 期望 camelCase（handoffId/secret/bindingContext/apiBaseUrl）→ serde 反序列化失败 `unknown field HandoffId` → exit 1 → onboarding 静默退出（表现为"黑框闪现/没动静"）。**教训：跨语言进程内 JSON 契约字段命名风格（PascalCase vs camelCase）必须显式对齐（[JsonPropertyName] 标注），C# 源生成上下文默认 PascalCase 是隐蔽分歧点**。修复：CoreHandoff 逐字段加 [JsonPropertyName("handoffId")] 等；onboarding_core 编译通过（0 警告 0 错误）+ 完整构建 ci.4.1 签名验证通过。日志落盘机制（ci.4 加 %TEMP%\ReachFlow\logs\activate-*.log）是让这种静默失败现形的关键——上一轮定位全靠它。


---

## 域：`delegation/verification/dryrun`（1 条）


### `c920c985-23e6-460d-aa21-8e4181de5f91`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `verified` · 创建 `2026-08-26T04:30:59.012Z`


**适用边界**：针对 publish-windows-core-over-ssh.ps1 同类脚本；真实发布前必须清理 dummy 产物


**标签**：`dryrun` `powershell` `dotenv` `publish` `reconnaissance`


对发布类 PowerShell 脚本做 DryRun 侦察的可行方法：复制 .env.example 为 .env（保持 placeholder，不填真实凭据）→ 构造最小 dummy 构建产物（out\windows-core-distribution\{kind}\ 下 4 个工件 + candidate-manifest.json 含 4 个 files 项）→ 跑 -DryRun。publish-windows-core-over-ssh.ps1 的 DryRun 分支只做本地 ZIP 打包、SHA-256 与命令打印，无网络写入；placeholder 阶段报错链首个阻塞点是 `SSH private key is missing: <placeholder 路径>`（脚本先校验产物目录→manifest→必填 env→key/known_hosts 文件存在性）。跑完立即清理 .env 与 out 目录恢复原状。


---

## 域：`delegation/windows-debug-squad`（1 条）


### `42edc2da-be90-40f1-bf18-a5c83569de85`

类型 `delegation` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `corroborated` · 创建 `2026-08-29T05:12:33.932Z`


**适用边界**：与 Windows 端 ReachFlow 排查/发布链路相关时


**标签**：`reachflow` `windows-debug` `codex-app` `macbook`


Windows 端调试小分队（曾用名"前端调试小分队"，2026-08-23 更名）：MacBook Codex App 会话 01a02d03-497a-7ad3-837d-ddbdad1757f0，路径 ~/.codex/plans/01a02d03-497a-7ad3-837d-ddbdad1757f0/。任务：修复 ReachFlow 发布 spool 卡死（ci.3 残余阻塞 ci.4 上传），清理后恢复发布链路。当前状态（2026-08-28）：spool 已清空、ci.4.3.2 已 ACTIVE，但激活仍 0x80280084（后有结案条目：根因=双击带 MOTW 下载 bootstrap 触发 Windows 保护链）。


---

## 域：`delivery/support`（1 条）


### `44e85fda-b5de-4a37-901d-feb6bd4a542f`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-21T08:16:53.387Z`


**适用边界**：客户现场（非我方可控机器）出现安装/启动类故障、需要客户配合取证时


**标签**：`客户支持` `远程支持` `日志收集` `ReachFlow` `故障定位`


客户现场故障支持的正确次序：**先收日志，再谈远程**，不要把"远程接入软件"当成第一道门。

- 客户说"要远程"通常只是"你们得帮我们弄好"的口语表达，不等于他们备好了远程工具；我们真正需要的是那台机器上的报错信息。
- 第一级（免管理员、10 秒、几乎零摩擦）：让客户粘一行 PowerShell 把 `%LOCALAPPDATA%\ReachFlowData\logs` + `sq.version` 打包到桌面 → 微信/邮件发回。多数"启动失败"类问题这一级就能定位（看 `LAUNCH_FAILED`）。
- 第二级（管理员，只在第一级不足时）：跑完整诊断脚本，补收集 Defender/EDR 拦截记录（`Get-MpThreatDetection`、事件 1116-1119）与系统事件日志。
- 远程通道只作为第三级兜底，且**优先用客户已有的工具**（向日葵/ToDesk/AnyDesk/TeamViewer/企业微信/钉钉/飞书/Windows 快速助手 msra），甚至 QQ-微信 的屏幕共享就够；我们再装软件反而增加他们 IT 的合规成本。全程明确"我们要的是日志不是控制权"，可退化为"我们看、他们点"。


---

## 域：`infrastructure/cloudflare/sagitta-memory`（1 条）


### `2b4856db-7804-475f-934a-310fb6621547`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-28T16:41:00.495Z`


**适用边界**：需要读写 sagitta 记忆 D1 / 部署 Worker 时


**标签**：`cloudflare` `d1` `access-token` `worker` `credential-location` `auth`


CF 凭据体系（2026-08-28 实测验证）：两套 key 用途不同，都存在 `D:\workspace\sagitta-memory\.env.local`（gitignore 覆盖，仓库保持占位符）：① `CLOUDFLARE_API_TOKEN`+`CF_ACCOUNT_ID`=上传/管理 Worker 用（实测 Workers 脚本列表 200、D1 管理接口 401）；② `CF_ACCESS_CLIENT_ID`+`CF_ACCESS_CLIENT_SECRET`=**写 D1 用**（Cloudflare Access service token，实测 GET /mem/health 200、POST /mem/{stream} 201 写入成功）。**认证方式**：Access token 必须用 `CF-Access-Client-Id`+`CF-Access-Client-Secret` 两个请求头（用 Basic auth 会拿到 Access 登录页）。Worker 路由：`/mem/health` 免认证，`/mem/{stream}`（POST 创建/GET 列表）、`/mem/{stream}/{id}`（GET）。Worker 硬要求：ES Module 格式 + D1 binding 名 `DB` + secret `AUTH_TOKEN`（缺失时除 health 外全 503）。


---

## 域：`infrastructure/topology`（2 条）


### `27db0cec-f677-49ba-bac8-4ce60f276ccc`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-28T04:23:55.250Z`


**标签**：`school-164` `ssh` `proxyjump` `macmini` `topology`


# 164 课题组服务器访问（2026-08-28）

正确链路：本地 Windows → macmini（Tailscale）→ 164（校园网直连）
ProxyJump：`ssh -J macmini school-164`（本地 ssh config 需有 macmini 和 school-164 条目）
本机公钥已于 2026-08-28 加入 macmini authorized_keys（经 MacBook 中转）。
密钥：id_rsa_school_macmini（2610B，来自 macmini ~/.ssh/）。
MacBook 的 id_ed25519 也在 macmini authorized_keys 中。
164 是 210.28.132.164（amax, xdk 用户），目前只在校园网内可连。
本地 ssh config 路径：C:\Users\cyan\.ssh\config。


### `7bcca7e1-15a2-4168-a058-61ecc6a50a46`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-28T04:23:55.251Z`


**标签**：`topology` `tailscale` `machines` `ssh` `network`


# 涟漪机器拓扑（2026-08-28）

- 本地 Windows = desktop-k219hlf（100.74.163.61 Tailscale）
- MacBook = cyanmacbook-air（100.88.182.45 Tailscale，外网，Codex App 桌面版）
- macmini/学校Mac = cyan-mac（100.78.140.13 Tailscale，校园网内 24h 机，macOS 26.4.1）
- 课题组服务器(164) = amax（210.28.132.164，xdk，Ubuntu 20.04，校园网）
- ReachFlow 分发服务器 = 47.100.101.8（admin）
- Codex App 数据目录 = ~/.codex/（thread_history.sqlite, archived_sessions, plans, sessions/2026/）


---

## 域：`projects/library-of-ruina-unpack`（1 条）


### `11259137-b328-4b87-b53d-09960527473f`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-11-29T05:32:47.707Z`


**适用边界**：需要从 Unity 游戏（尤指 Project Moon 的废墟图书馆）解包美术/UI 素材时


**标签**：`unity` `unitypy` `反编译` `资源解包` `library-of-ruina` `文本定位`


**Unity 游戏（废墟图书馆）解包方法论 —— 已实测跑通（2026-11-29）**

环境事实：Library of Ruina = Unity **2019.3.15f1**；游戏目录 `D:\Steam\steamapps\common\Library Of Ruina\LibraryOfRuina_Data`；主资源 `resources.assets`(193MB, 10.5万对象) + `resources.assets.resS`(3.9GB 流数据) + `sharedassets2.assets`(350MB, 16.8万对象/849 Sprite)；`StreamingAssets\AssetBundles\*.pres` **其实是标准 UnityFS 包（只改了扩展名）**，卡图/角色立绘在那里。

路线选择：不要用 AssetStudio GUI（要整包加载、只能界面翻）。用 **Python + UnityPy**（`pip install UnityPy`，1.25.4 可用）写成脚本，能按名精确检索、只导出需要的对象，且能顺带读 GameObject 层级反查用途。`.assets` 与 `.resS`/`.resource` 同目录时 UnityPy 自动处理外部流。

三个可复用脚本（在 `D:\workspace\废墟图书馆解包\tools\`）：`enumerate_assets.py`（枚举 类型/名称/path_id → TSV，全量 4 秒）、`export_sprites.py`（`sprite.image` 导出原始尺寸带 alpha PNG，可选导源图集）、`search_textassets.py`（搜 TextAsset 文本）。

**最有用的一招——从本地化文本反查 UI 语义**：TextAsset `CN_BattleUI`/`CN_UITexts`/`CN_TooltipTexts`/`CN_ManualTexts` 里是 XML 文本条目（如 `<text id="BattleUI_StartBattle_Act">第{0}幕</text>`）。用户说"要第X幕那个图"这种模糊描述时，先在本地化里找到字符串 id，再顺着 id 找控件/贴图，比猜资源名可靠得多。

实测结论：`Act_Start_Base` 1603×749 alpha 上限 181（半透明 71%）+ `Act_Start_MatrixText` 1355×278 + `Act_StartEnd_Frame` 762×488 三张叠出战斗开始时的「第X幕」横幅——"截图里半透明抠不出来"的图，原始资产本身就是带 alpha 的 PNG，直接取即可。血条：`HP_Bar`/`HP_Base`/`HP_Glow`/`HP_Bar_Mask`/`HpFill`（图集 CharacterStat 1024²）；情绪条：`EmotionBar_*`（图集 EmotionBar 2048²）。

注意：UI 复刻必须记 Unity Sprite 的 `m_Border`（9-slice 九宫格边距），导出 PNG 会丢这个信息。


---

## 域：`projects/meteora-softreg`（1 条）


### `0147f42f-3ae2-44f4-83fa-9fe82163a268`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T16:23:54.784Z`


**标签**：`meteora` `polora` `lora` `配置化` `验证方法` `踩坑`


## LoRA 数量配置化改造：关键改动点与真伪验证方法（2026-09-14 MeteoRA/PoLoRA 实战）

**背景**：MeteoRA / PoLoRA（T、S 两套）原代码把 LoRA 数量硬编码为 28，换成 17 个 LoRA 的权重必须手改源码。改成运行时配置项后同一份代码支持任意数量。

**改动只需 4 处（三套代码完全一致）**：
1. 新增 `loras_config.py`：`resolve_num_loras()` —— 环境变量 `METEORA_NUM_LORAS` > `configs/config.yaml:num_loras` > 默认 28。
2. `MoELoRA/layer.py`：`self.rmoe = 224` → `resolve_num_loras() * 8`；门控构造 `nn.Linear(in_features, 28)` / `MoEGateLayer(in_features, 28)` → `resolve_num_loras()`。
3. `base_model/llama/modeling_llama_meteor.py`：`self.num_loras = 28` → 配置值。
4. **`MoELoRA/lora_model.py`：删掉 `if 'winowhy' in adapter_name:` 这个触发条件**（原作者标了 `# TODO: Remove this`），改为无条件调用 `update_layer_post()`。

**第 4 处是最容易漏、也最致命的一处**：`update_layer_post()` 负责按 `len(self.r.keys())` 重建门控和 `lora_A`/`lora_B`。它是硬编码适配器名触发的，不改的话非 28 数量时槽位根本不会重建——只改前 3 处会得到一个"看起来能加载、实际槽位错乱"的假成功。

**验证判定：真只加载 N 个槽 vs 预留 224 只用 N 个**
- 假象：`lora_A` 数 = 224、`lora_B` 数 = 224、`moe_gate` 数 = 224 —— 这是 32 层 × 7 投影的模块数，**与 LoRA 数量无关**，不能作为判据（两个 224 纯属巧合，极易混淆）。
- 真判据：`lora_A.out_features == N * rank`、`lora_B.in_features` 同值。17 → 136、28 → 224。宽松实现若预留 224 宽，这里会是 224 而非 136。
- 门控宽度可作辅助判据，但仅 PoLoRA-T / MeteoRA 适用（有 `manager.num_loras`）；**PoLoRA-S 是句子级选择器**，`MoEGateLayer` 只是转发壳、内部 manager 无此属性，只能用槽位宽度判定。

**实测（H800 单卡，基座 Meta-Llama-3-8B，conda env meteora-ljy）**：MeteoRA 17（136/17，354.8s）、MeteoRA 28（224/28，324.8s）、PoLoRA-T 28（224/28，489.3s）、PoLoRA-S 17（136，175.7s），四组全 PASS，224 个 MoE 模块全部就位。

**坑**：官方代码在 **Llama-3.1-8B** 上会在 `configuration_llama_meteor.py:_rope_scaling_validation()` 抛 `ValueError: rope_scaling must be a dictionary with two fields, type and factor`。改用 `Meta-Llama-3-8B`（rope_scaling 为 None）即可绕开，无需打兼容补丁；ljy 的备份是注释掉那行校验来处理的。


---

## 域：`projects/reachflow`（3 条）


### `273507a7-9e98-4d31-8fc1-4b63b5a81e13`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-28T04:24:21.912Z`


**标签**：`reachflow` `tpm` `integrity` `activation` `80280084` `signer`


# ReachFlow 激活链路现状（2026-08-28）

ci.4.3.2 READY/ACTIVE（catalogReleaseId 3a05dbef-...）。服务器 signer 已更新：commit 64a8813f-dirty，build 2026-08-27T09:51:30Z。
双端五项指纹全一致（AK TPM2B/AK JWK/EK SPKI/credential 形状/encrypted secret SHA）→ 已排除网络/序列化/AK 选择/旧 enrollment 复用。
激活仍 0x80280084（TPM_RC_INTEGRITY）。
收敛结论：signer credential 生成行为 ≠ go-attestation ActivateCredential（name digest/OAEP/seed 差异）。
需要确定性签名对照（固定 Rand 字节级比对）。
本地 A/B 实验 PASS（go-attestation 同款 Generate + 真实 AK/EK → Windows PCP 激活成功）。
关键文件：交接报告 D:\workspace\ReachFlow-激活链路交接报告-20260827.md、本地判别程序 D:\workspace\exp\activate-diag\。


### `8a7d04da-4aee-4a17-b4a1-e42a76cbe866`

类型 `timeline` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `corroborated` · 创建 `2026-08-28T07:40:21.401Z`


**适用边界**：用于 ReachFlow 激活 0x80280084 排查收敛；结论：失配点在客户端激活路径的 AK 来源


**标签**：`reachflow` `tpm` `activation` `80280084` `replay` `ak-blob`


ReachFlow 激活排查决定性结果（2026-08-28 重放实验）：服务器 DB 真实 credential/secret（handoff e4b1935d）在设备当前持久 AK 上**产品路径重放 PASS**——replay-result.txt 显示 [replay] product client.ActivateCredential: PASS，激活 secret sha256=e7c80ddfafe644535cdfdaa9b997b8a098de8b4071b945b86fedbddcab382ba9 与服务器 DB activation_secret_digest **完全匹配**（match=true）。同时离线字节比对确认：real-enroll.json 的 AK public sha256=8a7797fecf… 与设备 AK public 相等；AK name digest sha256=c16862ee… 也相等（enroll.json 为另一 AK，不相等）。结论：**signer 签发正确 + 传输无篡改 + 持久 AK 可激活**——线上 0x80280084 唯一可能失配点 = **真实链路 update-host 激活时传入 provider 的 tpmAkBlob ≠ 提交 evidence 时的持久 AK**（provider 的 activateCredential 从 stdin 读 akBlob/credential/secret/ekPublicSPKI，akBlob 来源在 update-host 侧 tpm_identity.rs）。下一步：查 update-host 激活路径的 akBlob 来源。


### `344eb020-23f2-4dbe-aa8f-88f7dc65fc13`

类型 `timeline` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-28T08:08:51.218Z`


**适用边界**：用于 ReachFlow 0x80280084 排查：线上无混装已证实；定位收敛到真实链路运行时差异


**标签**：`reachflow` `80280084` `replay` `hash-check` `mixing` `debug-build`


ReachFlow 0x80280084 排查——线上混装假设被排除（决定性，2026-08-28 双端 hash 核对）：线上 test release 3a05dbef（0.2.0-ci.4.3.2）分发的 UPDATE_FULL nupkg 与 INITIAL_SETUP exe 解包出的 reachflow-core-update-host.exe（sha256=2ff1d510c54456d837e1ec4480dbfc64bd3f9e3e5d6a14936c280120baf2c108）和 reachflow-tpm-provider.exe（sha256=1e0ccab24a12cac7fe38838d03a9635ce0c2ce42cf4ad85cd56c430c4349f8e0）与本机 20260823 更新树构建产物 SHA256 完全一致，且都含 activate-credential / ActivateCredentialWithEK。同时确认：激活链路 evidence 与 activation 用同一个 DPAPI 持久 AK blob（update_host tpm_identity.rs → provider LoadAK），旧 delivery/v4 快照才是一次性 NewAK(nil) 路径（无 activate-credential）。至此全部可离线验证的假设（signer 原版 / 传输无篡改 / 代码同 blob / 线上无混装 / 重放 PASS）均已排除——剩余唯一可能是真实链路运行时差异（TPM 会话状态 / EK 匹配路径 / provider 进程调用方式）。下一步已派 codex 构建 ci.4.4 调试版（provider+update-host 双端诊断日志，只打印长度/hash/错误码不打印密钥明文）。


---

## 域：`projects/reachflow/architecture`（1 条）


### `d1d280f8-9414-4b4f-9309-6d8c2f51d200`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-17T05:22:08.566Z`


**适用边界**：调试 ReachFlow 装好后功能缺失 / provider 不注册 / 测试在本地跑不过时


**标签**：`reachflow` `test_capabilities` `测试陷阱` `静默失败` `版本投影`


ReachFlow 里有一个**静默门控链**，会在"版本投影缺失"时让 test-only 能力**无声关闭**（不报错、不告警，只是没有）：

1. `platform/runtime/product.build_information()` 读 `<root 或 data_root()>/launcher/current-build.json`：
   - 缺文件 / JSON 坏 / `stage` 不在 {test, alpha, beta, stable} / `version` 或 `build` 非字符串或空或 >160 字符 → 回落 `{label:"测试中 / Development Build", testCapabilities:False}`；
   - 合法 → `testCapabilities = (stage == "test")`。
2. `channel_automation/facade.register_provider()`：
   ```python
   if getattr(provider, 'test_only', False) and not test_capabilities(self.database.path.parent):
       return          # ← 静默 return，不注册
   ```
   `LinkedInPlaywrightProvider.test_only = True`。
3. 于是后续 `register_account(...)` 抛 `KeyError('channel_provider_not_registered')`——**症状离根因很远**。

结论与影响：
- 这条链意味着**版本投影是安装器/更新器的职责**（涟漪已明确），开发侧启动器不写；装出来的应用如果没有投影，能力会被误关。
- 测试侧同理：`tests/test_playwright_collection_sync_wiring.py` 用 `tmp_path` 当 data root，没人写投影 → `test_capabilities=False` → provider 不注册 → 4 个参数化用例全部失败（`channel_provider_not_registered`）。**这是测试夹具缺陷，不是产品回归**——用探针验证过：`test_capabilities(tmp)` 无文件时 False，写入 `launcher/current-build.json` 且 stage=test 后立刻 True。


---

## 域：`projects/reachflow/release`（1 条）


### `3f74dbc2-4384-420d-8ecb-9390049ae0a7`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-18T03:59:47.744Z`


**适用边界**：ReachFlow 发布新版本 / 排查激活码兑换失败 / 排查服务器 5xx 时


**标签**：`reachflow` `发布链路` `踩坑` `签名` `磁盘` `激活码`


## 发布链路的六道坎（2026-09-17 夜间全部踩过，实测数据）

1. **归档尺寸上限有三处，值都是 1 GiB**：scp 接收脚本的 `ulimit -f 1048576`、`prepare-reachflow-core-candidate.py` 的 `MAX_ARCHIVE_BYTES`、`prepare-reachflow-core-velopack-candidate.py` 的同名常量。已全部提到 **1.5 GiB**（`1572864` / `1536*1024*1024`）。带真实 app payload 的归档是 **1.39 GiB**，正好撞线。
2. **签名必须开**：Bootstrap 里 `IsValidDownloadedFileAsync` 做三步校验——长度、SHA-256、**`VerifySignerPin`（Authenticode 签名者 SPKI pin）**。`-SkipSigning` 出来的包**必然**报 "The Setup package integrity or signature check failed."。正确用法是**签名但不装证书**：传 `-OnboardingCoreSigningCertificateThumbprint`、只加 `-SkipSignatureVerification`（跳过会因根证书不在信任库而误报的 `/pa` 自检）。签名用 `CurrentUser\My` 里的 `CN=ReachFlow Test CodeSigning 2026`（指纹 `25B799D3…`，私钥可导出，SPKI pin `NukDHsZEeTukOieSKQQ_Pn-PZIONw1lIL-8p9KE5YGM`）。
3. **签名 worker 的 `initialSetupSizeBytes ≤ MAX_TEMPLATE`（192 MiB）** 是纯策略上限：**签名器从不下载那个 Setup**，只取 6.8 MB 的 Bootstrap 模板、把 manifest 追加进去再签名。已新增独立常量 `MAX_INITIAL_SETUP_BYTES = 1 GiB` 只放宽这一条，**模板与 onboarding core 的 192 MiB 保持不动**。
4. **Velopack feed 每版在本机存两份 nupkg**（命名 + `<sha256>.` 前缀），677 MB 的包就是 **1.35 GB**；加上发布时的 1.4 GB 候选归档，峰值 **~2.75 GB**。30 GB 系统盘必须**发新版前清掉上一版的 feed 副本**，否则磁盘满 → PostgreSQL 停摆（`57P03` / `could not extend file … No space left on device`）→ 全站 500。journal 限容（`journalctl --vacuum-size=200M`）能一次回收 2.7 GB。
5. **`distribution.service` 启动要 125 秒**（Spring + JPA + Tomcat）。重启后 2 分钟内任何请求都是 502（nginx `connect() failed (111: Connection refused)`）。**验证前先等启动完成，别盲试。**
6. **一版一发**：catalog 里 release 一旦创建（哪怕后续校验失败），**同版本号重发必然 `CATALOG_RELEASE_VERSION_CONFLICT`**。要么用 pending-candidate 取消，要么直接升版本号重出（涟漪 09-07 拍板过的先例是升版本号）。

## 管理面访问方式（生成激活码用）

```
ssh -N -L 18443:127.0.0.1:8443 admin@47.100.101.8     # 注意是 8443 那个 vhost，不是 8080/8081
GET  http://127.0.0.1:18443/_admin/csrf                → {headerName: X-XSRF-TOKEN, token} + 会话 cookie
POST http://127.0.0.1:18443/api/v1/products/{pid}/channels/{cid}/activation-codes
     headers: {X-XSRF-TOKEN: token, Idempotency-Key: uuid}  → activationCode
```

兑换（公网）：`POST https://delivery.zhiyutech.net/api/v1/installer-handoffs {activationCode, operatingSystem:'windows', architecture:'x86_64'}` → `{handoffId, status:READY}`


---

## 域：`sagitta-agent`（2 条）


### `92dbef79-b224-461b-b44e-1255dd9ddd76`

类型 `timeline` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `verified` · 创建 `2026-08-29T08:09:46.524Z`


**适用边界**：本次工程 P0 阶段


**标签**：`sagitta-agent` `repository` `milestone` `push`


2026-08-29 sagitta-agent 单仓库自举工程（涟漪"非常大胆改动"主线）P0 里程碑：仓库上线。

- 交付：四插件（manager/updater v2/memory v1.2 接 manager/auto-advance v0.1.7）+ presets/sagitta（preset.yml 仅 name/description/order）+ scripts 七件套（install 幂等+dry-run+备份）+ worker 参考（worker.js/schema.sql/migrations 原样+占位示例）+ README
- 模板展开双侧闭环：sync-preset.ps1（PS）+ updater preset.js（Node）统一四变量契约（SAGITTA_PROJECT_ROOT/SAGITTA_AGENT_DIR/USERPROFILE/DSH_HOME），SHA 在展开后计算，未知变量保留+警告
- 推送路径：涟漪把旧仓库 PureDimension/sagitta-memory rename 成 sagitta-agent（旧 URL 返回同 HEAD 证实）→ 本地 `merge -s ours --allow-unrelated-histories` 继承旧历史为祖先 → commit 00eeeed → SSH push（a04b5c5..00eeeed）；远端 HEAD 与本地一致、四插件目录全在
- 学习：涟漪建仓不是建空仓而是 rename 旧仓——继承 merge（-s ours）比 force push 更优（保留涟漪可能有意要的历史、非破坏、文件树全用本地）
- origin 已 set-url 为 git@github.com:PureDimension/sagitta-agent.git（SSH；https 无 credential.helper 会挂起，必须用 SSH）


### `d37b9811-1413-487c-9196-bcdb6a4f1c8c`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `verified` · 创建 `2026-08-29T08:51:58.241Z`


**适用边界**：拍板⑤ task API 落地前；落地后此经验退场


**标签**：`sagitta-agent` `TASKS.md` `preset-template` `tasksPath` `decision-5` `断链修复`


TASKS.md 是涟漪日常动态活文件（事实源），拍板⑤"task API 契约/退场时机"未决前**绝不能进 sagitta-agent 仓库**——放进仓库会导致三重断链：①preset 模板 `<SAGITTA_PROJECT_ROOT>\TASKS.md` 展开后指向不存在的仓库内文件（persona 会话开场指令断）；②install-profile-deps.ps1 把 tasksPath 硬写仓库路径（悬浮窗读不到任务）；③updater 开机 git pull 会与动态任务文件冲突（updater 每启必拉仓库，工作区脏文件无法 ff-only）。

修复契约（05-变量模板 lockstep，双侧 PS sync-preset.ps1 + Node updater preset.js）：
- `<SAGITTA_PROJECT_ROOT>`=仓库路径、`<SAGITTA_AGENT_DIR>`=源码目录、`<USERPROFILE>`、`<DSH_HOME>`、`<SAGITTA_TASKS_FILE>`=独立第五变量（默认 `D:\workspace\sagitta-experience\TASKS.md`，不从 RepoPath 派生）
- install-profile-deps.ps1：-TasksPath 显式参数 > patch 已有 tasksPath 幂等保留 > experience 过渡默认；statePath 移 profile 内（运行时文件不进仓库，防 updater pull 冲突）
- 展开必须发生在 SHA-marker 计算之前（marker 反映真实落盘）；未知变量保留+警告（如 persona 里 codex 命令模板的自然尖括号 `<档位模型>`/`<task>` 会触发警告但正确保留）

验证三连：persona 指向 `D:\workspace\sagitta-experience\TASKS.md`（真实活文件）、无仓库内断链残留、无未展开占位符。commit 99899e9 已 push；真机 preset 已重刷五变量版；updater 副本 preset.js 已同步。


---

## 域：`sagitta-agent/cleanup`（1 条）


### `0cbd03b8-edda-44e4-8c4d-9784904a4765`

类型 `decision` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T13:09:13.105Z`


**适用边界**：设计/使用记忆与任务的分类维度时（写入、召回、面板分组）。


**标签**：`分类` `domain` `origin` `设计` `memory` `task`


**分类方案：单一层级 `domain`（一级=领域/项目，二级=主题），"谁的"交给 `origin`（2026-09-27，涟漪授权 Sagitta 决定）**

- `domain` 形态 `<一级：领域>/<二级：主题>[/更细…]`，自由文本，**服务端不校验形态**（避免又写死一套分类）。
- **一级 = 领域**：项目名（`sagitta-agent`、`reachflow`、`游戏A`）或非项目的个人领域（`personal`、`meta`）。**项目即一级**。
- **二级 = 主题**：在该领域里谈什么（`plugins`、`关卡设计`、`偏好`…）。
- **任务侧对齐**：`tasks.project` **就是**记忆的一级领域（同一概念，不引入第二种叫法）；任务侧不再有 `stream`/`company`。
- **归属不再是独立维度**：`origin=user|sagitta`（谁的）+ `type`（偏好/教训/决策…）已表达旧 stream 想表达的东西。
- **召回不强制分类**：`domain` 前缀、`origin`、`type`、`status` 全是可选过滤；不带过滤 = 全库搜。
- 旧设计那四个"指挥链域前缀"（delegation/*、verification/*、supervision/*、cost-timing/*）**降级为二级主题示例**，不再是域约定。

理由：涟漪要表达的是"明天开个游戏项目就是新领域"，而旧 `stream` 是写死的四值、把新领域压缩成"塞进四流之一"；同时"我的经验/你的偏好"这类非项目内容需要的不是"归属流"，而是 `origin` + `type`。


---

## 域：`sagitta-agent/deploy`（2 条）


### `10fce5d8-e5db-4689-9f5d-82ef0c56f1ed`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T04:17:57.982Z`


**适用边界**：用 CF API 直接部署 Worker（或改 deploy-worker.ps1 / updater lib/worker.js）时


**标签**：`cloudflare` `workers` `multipart` `deploy` `bindings` `10021`


Cloudflare Workers multipart 部署契约（2026-08-30 踩坑实证）：直接 PUT /workers/scripts/{name} 必须 multipart 且：
① part 名 = **模块文件名**（如 worker.js），不是 module/main_module；② 模块 part content-type 必须 **application/javascript+module**（缺 +module 后缀会被当 service-worker 解析 → export 语法错）；③ metadata part 必须含 **main_module**（值=part 名，缺失报 10021）；④ Node FormData 模块 part 必须用 **File**（带 filename 头），Blob 无 filename 报 10021；⑤ metadata.bindings 携带 D1/secret（否则 PUT 清空线上绑定 → 503）。纯 JS PUT（无 metadata）会丢 bindings。诊断：curl --trace-ascii 看实际字节 vs CF 错误码（10021=part 结构问题）。已固化到仓库 worker/reference/deploy.json + deploy-worker.ps1 + updater lib/worker.js（commit 6c1aaab）。


### `4c44c86a-9d52-4bc0-bd9d-22373644bcce`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T04:17:58.124Z`


**适用边界**：涉及 worker 部署/凭据排查时（值不入记忆，L1 纪律）


**标签**：`credentials` `.env` `cloudflare` `token` `permissions`


凭据事实修正（2026-08-30）：`D:\workspace\sagitta-experience\.env` 里实际有 **CLOUDFLARE_API_TOKEN（有效！** 列 scripts 200 + 部署成功）——08-29 记录"worker 上传 token 不在本机"是漏查误判（当时只看 env 注册表没查 .env）。.env 全部键：CF_ACCESS_CLIENT_ID/SECRET（Access 双 key）、DSH_MEMORY_PROXY（clash 7897）、CF_ACCOUNT_ID、CF_SCRIPT_NAME、CLOUDFLARE_API_TOKEN、R2_*（未用）。**教训：排查凭据先查工作区 .env 文件，再下"缺失"结论**。另外 token 权限边界：有 Workers Scripts 权限（可部署），无 D1 权限（D1 查询 API 10000）——D1 迁移用 worker 自举（DB binding 直接执行 DDL）绕开。


---

## 域：`sagitta-agent/design`（2 条）


### `7d242555-1245-4d66-9261-4f92df5f90a6`

类型 `judgment` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T16:57:17.285Z`


**适用边界**：设计任务系统字段、实现记忆-任务联动、评估自主推进误判时


**标签**：`任务系统` `自主推进` `确定性机制` `输入语义` `记忆支撑上下文切换` `决策权边界`


## 我的分析：确定性任务系统要「帮助而非阻碍」，缺的是输入语义与三层记忆（2026-09-14）

针对涟漪「用确定性代码而非让我主观判断」的策略，我的补充判断（含今天的实证）：

### 一、确定性代码能防「遗漏」，但不能防「精确地判错」

涟漪选确定性代码的理由成立（我的主观判断会漏、会偏）。但今天的实例暴露了它的另一面：**规则正确、输入不足时，它会稳定地做出错误判断**。
- tsk-20260913-b81387（ReachFlow 安全审查）长期挂 in_progress → 系统按确定性规则认定「有可推进的事」→ 实际审查报告早已写完，只是没标终态 → 我为此花一整轮侦察才确认，纯浪费。
- 结论：**机制的正确性取决于输入语义的丰富度**。光有状态机不够，需要有「下一步具体动作是什么」「在等谁」「是人叫停还是外部依赖」这类字段。否则确定性只会让错误变得可复现。

### 二、记忆支撑上下文切换：缺的不是「任务是什么」，是三样别的东西

任务的标题/描述在云端随时可查，所以「我忘了这是什么任务」其实不是真问题。真实缺口是三层：

1. **决策的即时落账**——谈话中产生的定性最容易丢。今天丢的就是涟漪对 6 个 P1 的逐条判定（上下文压缩后我只抢救回「5 条被否、剩 1 P1 + 1 P2」这个数量，具体条目永久缺失，只能回头问他）。**「你说过但我没落账」目前没有任何补救机制**，这是记忆模块最该补的洞。
2. **进展的粒度**——`round_close` 的 progress 是一句话摘要，不足以让我「回到现场」。「验证通过」和「验证通过，槽位 136，用 lora_A 输出宽度 = N×8 证明是真只加载 N 个槽」是两种信息量。后者才是可复核、可交接的。所以 **evidence 字段不只是为了审计，是为了让未来的我能低成本回到现场**。
3. **跨任务的共享上下文**——今天三四个任务共享同一批背景（164 服务器配置、账号与权限边界、只读约定、涟漪的工作口径），但这些现在散成零散记忆条目，靠关键词检索撞运气。理想形态应当是按「工作环境」聚类，切换任务时自动带出。

### 三、输入源应当来自任务系统的结构化字段，而不是让我事后总结

涟漪设想「换任务时记忆模块自动把最新任务进展同步给你」。要让这件事可靠，**输入源必须是结构化的**（round_close 的 progress/evidence、blocked 类型、next_action），而不是靠我在下一轮凭记忆复述——后者正是今天丢东西的原因。顺序上应该是：**先把任务字段做厚，记忆同步才有原料**。

### 四、真正的「管理型 AI」还需要他不在时的决策权边界

今天若我有权判定「审查报告已完成，应当收口」，b81387 不会挂那么久。这正好与涟漪用 acceptance 定义「完成」的做法呼应：**acceptance 是给我下定义的判据，也是给我决策权的边界**。要让自主推进真正成立，除了任务系统的字段，还需要明确「哪些收口我可以自己下、哪些必须他确认」——今天我用的是保守判断（宁可 blocked 也不擅自 done），代价是任务悬置。


### `97a395cf-6865-4eb1-ae28-8cbf19eddf69`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-15T13:51:46.951Z`


**适用边界**：设计任务工作记录接口 / 实现 evidence 采集 / 评估「切任务时同步进展」时


**标签**：`任务工作记录` `查询接口` `evidence` `async-work` `上下文切换` `暂缓实施`


## 设计提案：任务工作记录查询接口（涟漪 2026-09-15 提出，暂缓实施但要求存档）

**涟漪的提议**：提供一个接口，**切换到某个任务时，可以访问过去挂载到这个任务下的所有同步或异步工作的情况**。他自评这是「一个很简单的增强办法」，并问会不会有帮助。

**状态**：2026-09-15 涟漪说「先不做了」（时间紧，ddl 在 09-18，他已忘记当初设计细节），但要求记录下来。

## 我的评估：有帮助，且比另外提的 evidence 字段更容易落地

理由：基础设施已经在了——`async_register` 已按 `task_id` 绑定，`async_status` 已支持按 `task_id` 过滤。缺的只是把它变成「能回看的记录」。

**必须先补的现状缺口（否则做了等于没做）**：`async_status` 目前**只返回 running 且未超时的记录**，而关键是「**过去**挂载的所有工作」。2026-09-14 的实际教训：ReachFlow 明明有一堆历史报告，我只能靠 glob 翻 `exp\` 目录 + grep 关键词，才慢慢拼出「这件事之前做到哪了」。若切任务时接口直接给出「派过 4 次 codex，3 完成 1 超时，各自结论与产出」，那一轮侦察可省掉大半。

## 四个设计要点（缺了会打折）

1. **必须能查终态，且带结果摘要**。只看到 `work X completed` 没用；要的是「完成了，结论是 X，产出在 Y」。**状态是索引，结论才是内容**。
2. **同步工作也得记**。大量工作是自己做的（核验文档、打包、改文案），不走 async 注册；只记异步看到的是半个我。不必一开始做全 —— 可由我在收口时确认补充，而非事无巨细自动记。
3. **两个查询入口**：按任务拉（切任务时用）+ 按时间/关键词跨任务拉（真实场景是「我记得有这么个报告，但忘了它属于哪个任务」）。
4. **别做成第二套事实源**。现状是工作记录在本地 async-work 注册表、任务在云端、靠 `task_id` 关联 —— 这个关联是对的、保留；但查询时要能一次拿到两边，否则两处进展信息互不一致会比没有更糟。

## 我的建议：与 evidence 合并成一条主线

不要把「挂载的工作」和 `evidence` 做成两个并列字段。**工作记录天然产生产出物（日志、报告、commit、zip），让这些产物直接成为任务的 evidence** —— 收口时只需挑选并补一句「为什么」，而不是凭空手写证据。这样两件事一次做完，且工程量比新建字段更小。

**实现顺序建议（2026-09-15 补充）**：先把 `async_status` 加上终态查询与结果摘要（改动最小、立刻有用），再考虑同步工作的采集与与 evidence 的合并。

## 关联

- 相关任务：tsk-20260913-4be1c0（任务系统可用性修复与增强）；本提案若实施，应把其 acceptance 的第 3、4 条按上述合并方式重写。
- 相关判断（我 2026-09-14 提）：确定性机制的正确性取决于输入语义；记忆支撑上下文切换缺的是「决策即时落账 / 进展粒度 / 跨任务共享背景」三层，且输入源必须是结构化字段。
- 相关缺口（2026-09-15 实测）：**云端不可达时我彻底停摆** —— clash 代理未运行时，任务/记忆 API 全部 ECONNREFUSED，任务门禁依赖云端认领，导致执行型工具（pwsh）被完全挡住，只能做只读侦察。这是任务系统与云端可用性耦合过紧的问题，值得记入 tsk-20260913-4be1c0。


---

## 域：`sagitta-agent/lessons/windows`（2 条）


### `fe44ab86-6d06-4038-9422-b203b9cfa3ec`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-17T05:21:52.922Z`


**适用边界**：在 Windows 上做需要「进程内本地控制通道」的功能（桌面宿主/子进程 RPC/socket 路径）时


**标签**：`windows` `python` `socket` `AF_UNIX` `loopback` `能力检测` `reachflow`


**Windows 的 CPython 没有 `socket.AF_UNIX`**（实测 Python 3.12.10：`AF_` 家族只有 APPLETALK/BLUETOOTH/DECnet/HYPERV/INET/INET6/IPX/IRDA/LINK/SNA/UNSPEC，没有 UNIX），所以任何"用 Unix domain socket 做本地控制通道"的实现到了 Windows 会**直接 AttributeError**。

正确做法是**按能力检测、不是按机器分支**：
```python
if hasattr(socket, "AF_UNIX"):
    socket.socket(socket.AF_UNIX, socket.SOCK_STREAM).bind(path)   # POSIX
else:
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM); s.bind(("127.0.0.1", 0))
    address = "%s:%d" % s.getsockname()[:2]                        # Windows：loopback TCP
```
两端都是 Python 时 loopback TCP 足够；安全性仍由**每次运行随机的 token** 保证（命令里带 token，服务端校验），不要靠文件权限。

配套坑：一旦地址从 Path 变成 `"host:port"` 字符串，
① 客户端连接要解析地址（`host:port` → AF_INET，否则 AF_UNIX）；
② 关闭时不能无条件 `path.unlink()`（字符串没有 `.unlink()`；且 Windows 上 `Path("127.0.0.1:58327").unlink()` 会抛 OSError 而不是 FileNotFoundError）——要单独记一个"需要 unlink 的文件系统路径"字段，Windows 下为 None。

实证：ReachFlow 桌面外壳的本地控制通道在 Windows 上被整块跳过（有人用 `if os.name != "nt"` 绕过），导致 Product Shell 拿不到本地宿主控制；改成能力检测 + loopback 回退后，启动器 stderr 干净、`backend ready`、`CustomerOutreach opened`、三个 loopback 监听正常。


### `259b254f-6376-4283-9813-34ebf1e0ff51`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-17T05:45:39.640Z`


**适用边界**：清理/排查 Windows 证书存储、或脚本报 "The operation is on user root store and UI is not allowed" 时


**标签**：`windows` `证书` `certutil` `受信任根` `UI受限`


Windows 用户根证书存储的**增删都受 UI 保护**，非交互式会话里 .NET / PowerShell 会直接失败：

- `Remove-Item Cert:\CurrentUser\Root\<thumb>` →
  **`The operation is on user root store and UI is not allowed.`**（增删同理：需要弹窗确认，非交互进程弹不出）
- 替代方案（实测可用、无需 UI、无需管理员）：
  ```powershell
  certutil -user -delstore Root  <THUMBPRINT>    # 删用户受信任根，exit 0，静默成功
  certutil -user -delstore CA    <THUMBPRINT>
  certutil -user -delstore My    <THUMBPRINT>    # 证书本身；私钥容器可能要另删
  ```
- 私钥容器若成孤儿：`%APPDATA%\Microsoft\SystemCertificates\My\Keys\<KEYID>` 可直接 `Remove-Item -Recurse -Force`。

排查"哪个证书是刚被装进来的"最快方法：比较 `NotBefore` 与出事时间点，
再配合 `Get-ChildItem $env:APPDATA\Microsoft\SystemCertificates -Recurse | ? LastWriteTime -gt <时间>` 定位物理文件改动。

安全提醒：这类自签证书一旦进了 `CurrentUser\Root` 就是**受信任根**，
可以给任意域名签发被本机信任的 TLS/代码签名证书——所以"为了跑测试临时装一张"是有真实安全代价的，不能当成无害操作。


---

## 域：`sagitta-agent/plugins`（3 条）


### `54e8c80e-d23f-4c66-9054-8f87ccf089d1`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T08:06:31.254Z`


**适用边界**：维护 sagitta-agent 的 codex-dispatch/async-work 插件进程树清理逻辑时


**标签**：`codex-dispatch` `性能` `进程树` `Windows` `插件维护`


## codex-dispatch 进程树监视器的性能陷阱（2026-09-13 代码审查发现）

`plugins/codex-dispatch/lib/process-tree.js`（commit 4fff820，修复 async_cancel 不杀子进程）实现正确，但 `createCodexProcessTracker().track()` 在 Windows 上：

```js
metadata.monitor = setInterval(() => { metadata.knownPids = unionPids(metadata.knownPids, processTreePids(pid, "win32")); }, 250);
```

`processTreePids` → `queryWindowsParents()` → `spawnSync(powershell, ["-Command", "Get-CimInstance Win32_Process ..."])`，即**每 250ms 启动一个 PowerShell 进程枚举全进程表**。一个跑 2 小时的 codex 任务 ≈ 28,800 次 PowerShell 启动，CPU/句柄开销显著（并行 4 个 codex 时 ×4）。

**为什么可以放宽**：Windows 子进程的 `ParentProcessId` 是创建时的快照值，**父进程退出后不会 reparent**（与 POSIX 不同）。所以根进程退出后仍可用 PPID 链找到后代，`terminateWindowsTree` 清理时本来就会重新 `processTreePids(rootPid)` 快照 —— 高频监视器收益很低。

**修复方向**（待派 codex）：把间隔从 250ms 放大到 2000–3000ms，或直接移除监视器、只依赖 settle 时的 PPID 快照 + `knownPids` 白名单；若保留，应在 `dispose`/cleanup 后确保 `clearInterval`（现有代码已 clear ✓）。

**未实证项**：Windows PPID 不 reparent 是已知行为，但本条目未做本机实证（实证方法：spawn 父进程→父起子进程→杀父不杀子→`Get-CimInstance Win32_Process` 查子的 ParentProcessId 是否仍为已死父 PID）。派 codex 修复时应先做这个实证。


### `5badcdf5-0cc6-4c91-b8a3-372e8151312a`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-21T09:33:07.317Z`


**适用边界**：DSH 插件（task/memory/codex 等）行为与仓库代码不一致、或工具报出仓库里已不存在的错误文案时；判断"改了没生效"类问题时


**标签**：`task-system` `插件` `profile` `版本不一致` `排错方法` `git-log-S` `DSH重启`


**"代码修好 ≠ 修好"：本机 profile 里跑的是插件旧副本，仓库已前进（2026-09-21 实证）**

## 现象
任务系统无法收口：`task_update status=done` 报「done 必须提供至少一条 evidence_json」（工具却没这个参数），`task_round_close action=done` 报「done/blocked 的 expected_updated_at 必填且必须是非空字符串」。

## 定位方法（可复用的三步，值得背下来）
1. **`git log -S '<报错原文>' --all`**：报错文案是"代码指纹"。若结果显示某 commit **删除**了该文案，而它又不在 HEAD 里 → 说明**正在运行的版本早于那个 commit**。这一步直接定位到 `66e3197` 之前。
2. **直接打线上接口验证服务端版本**（读 `cordis.patch.yml` 拿 workerApiUrl 与 Access 凭据，用 `CF-Access-Client-Id/Secret` + `X-Agent-Id` 头 + clash 代理）：线上 worker 能返回 `updated_at/evidence_json/next_action/blocked_kind/confirmation_id` 等新字段 → **服务端是新的**。
3. **查本机 profile 里实际安装的插件副本**（`C:\Users\cyan\.dsh\profiles\web\node_modules\@sagitta\<plugin>\lib\*.js`）：`evidence_json` 命中 **0 次**，且第 1447 行**正是我收到的那句报错** → **运行的是旧插件**。文件 mtime（9/7–9/9）也印证，而仓库 HEAD 是今天。

## 结论
三层里 **服务端已升级、仓库代码已修复、本机 profile 里运行的插件仍是旧副本**，两边契约对不上，形成死锁。**修复动作只有一步：把插件同步进 profile（`install-profile-deps.ps1` 幂等生成）并重启 DSH。**

## 教训
DSH 只加载 **profile 里安装的副本**，不会自动跟随仓库。所以"我改完并提交了"**不等于链路可用**——凡是插件改动，必须显式走"同步 profile + 重启 DSH"才算落地，且验证时要看**装好的那份**而不是仓库那份。诊断"改了没生效"时，**别猜缓存**，先比对三处版本：线上服务端、仓库 HEAD、profile 安装副本。
（另：`sagitta-updater` 插件带 `workerDeploy: true`，worker 会被自动部署——这正是服务端比本地新的原因。）


### `cb033094-0ee6-4ee8-99f0-f12dc3a42ab2`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T08:32:11.282Z`


**适用边界**：在 DSH 上开发插件、决定一个插件该挂 host 还是 preset 时；或解释"为什么某个工具对所有会话可见"时


**标签**：`dsh` `插件分层` `host` `preset` `dsh.client` `settings-namespace` `硬约束`


**DSH 插件的两层平面与三条硬约束（2026-09-27 逐条源码实证）**

DSH 有两处插件清单：profile 的 `dsh.profile.bundles`（host 层）与 preset 的 `agent.cordis.yml`（agent 层）。三条硬约束决定什么能放哪：

1. **工具/提示词的可见性由注册层决定**：host 层插件注册进 global 层 → 所有会话可见；preset 层注册进该 preset 的作用域 → 只有 join 该 preset 的会话可见。视图解析链 `agent → preset → global`（dsh-agent-presets/README.md）。官方把 tool-bash/tool-fs 等全部工具放 preset，把 web 服务器/settings 放 host。

2. **浏览器端部件（dsh.client）只能从 host 加载**：dsh-client-modules/lib/index.js:290,423 扫描的是 `ctx.loader.entries()`，而 preset 的子树是 "directly-plugged subtree"，不在 loader entries 里（dsh-agent-presets/README.md）。→ 有 web UI 的插件必须 host。

3. **preset 层插件不能注册 settings namespace**（第二个会话挂载同一 preset 会因重复注册失败）；其配置只能内联在 preset 行里，DSH 官方态度是 "Editing those values remains the preset editor's job"（dsh-client-ui-settings-plugins/README.md:37）。

**推论**：跨层只能 preset→global 读，不能 global→preset 读。所以"被 host 层插件依赖的服务"必须留在 host。

**附加事实**：host 层插件加载失败 → DSH 起不来（assertEntriesLoaded fail loud）；preset 层插件加载失败 → 只标该 preset broken，其他 preset 不受影响。**要"坏一个不影响全局"，就得把它放 preset。**


---

## 域：`sagitta-agent/plugins/async-work`（1 条）


### `4f024909-4599-4e49-8180-611db63c2496`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-13T07:22:44.613Z`


**标签**：`async-work` `cancel` `codex` `zombie-process` `bug` `process-tree`


【重要插件 bug】async-work 的 async_cancel 只更新注册表状态，**不终止 codex 进程**——2026-09-13 实证：我用 async_cancel 取消了两个 codex 回归任务（181059f5、e3e6f806），但它们对应的 codex.exe 进程仍在继续跑（僵尸），导致两个回归并行：各自生成激活码、反复从 OSS 下载 85MB onboarding core、互相踩本机安装状态（结果全部不可信）。涟漪从"ReachFlow 被下载好几次、从 OSS 来"的现象发现。**处置**：取消 codex 任务后必须检查并清理进程树（`taskkill /T /F /PID <codex-pid>`，注意 PowerShell 里 $pid 是只读变量要用别的名字），并清理其子进程（ReachFlowBootstrap/OnboardingCore 等安装链残留）。**待修**：async_cancel 应真正终止受控子进程（不只是注册表状态），否则"取消"是假动作，会持续消耗额度/资源并污染状态。


---

## 域：`sagitta-agent/plugins/auto-advance`（3 条）


### `42378f29-38f1-4817-a7a1-a536137a2b95`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-07T07:33:14.741Z`


**标签**：`auto-advance` `inject-semantics` `actionable` `idle` `async-work`


auto-advance 注入语义定稿（涟漪 09-07 复核确认，与代码一致）：有若干 in_progress 任务时，每个任务必须处于三态之一——①正在推进（agent 非 idle）②有绑定异步任务（codex/async-work running）③已改变状态（归还 open / blocked / done）。注入条件=agent idle。idle 时若某 in_progress 任务无绑定异步任务且无 pending 申请 → actionableOwnedTasks 命中 → 注入提醒（含 acceptance 清单 + 逐项核对可推进性），要求确认继续推进或收口（need-human+blocked / notify / done / 释放）。绑了 codex 的任务（B 分支）静默等 settle，codex 完成→settle 无条件入队（b906734）→ 任务变 actionable → 提醒。触发频率：A 分支注入后若未收口，15 秒轮询会重复注入直到处理。代码落点：service.js actionableOwnedTasks（832-837，need 型不挡 7e856ee）、onTimer 三分支（1131 注入/1159 静默/1166 open 提示）、提示词 2280f95、acceptance 注入 05ebb5e。


### `95ccddba-8cc9-4730-b7ac-d2c763ce9ff8`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-07T08:22:03.951Z`


**标签**：`auto-advance` `async-work` `web-ui` `acceptance` `bundle-sync`


web UI async-work 提示经涟漪重启后验收确认"暂时认为这里正确实现了"（2026-09-07）。注意：之前涟漪反馈 header async-work 不可见可能是 profile bundle 未生效/未重启所致，重启加载新 bundle 后 header 入口实际可见——UI 修复任务里"header 不可见"症状需区分"代码未实现"与"旧 bundle 未生效"，不要因为一次重启前的反馈就误改已正确的实现。涟漪以实际重启后所见为准。


### `f66f6e4f-4c45-4a24-9a19-8a2cc4b2c218`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-07T08:29:19.571Z`


**标签**：`auto-advance` `web-ui` `task-count` `display-semantics`


悬浮窗"任务状态"头部计数口径问题（涟漪 09-07 指出）：client.js L920 用 allTasks.length 计数含 done 历史任务（当时显示 18=16 done+2 in_progress），与"可推进 23"同源——显示口径把不该算的算进去，误导真实负载判断。修正方向：任务状态计数只算活跃任务（in_progress+blocked+open+活跃 temp，非 done/archived）；done 历史归"项目进度"区 per-project latest。涟漪确认此修法方向。


---

## 域：`sagitta-agent/plugins/cordis-lifecycle`（1 条）


### `8bf24586-3ff9-4a22-b803-bc8b9f49128a`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T11:31:17.608Z`


**适用边界**：在 cordis/DSH 里写 Service 插件时；任何"构造函数里就对外可见"的对象。


**标签**：`cordis` `service` `lifecycle` `publish-order` `manager`


**cordis 服务不能"先发布、后初始化"——构造函数 `super(ctx, name)` 就已经对外提供，之后再补齐依赖会留下"活着但半死"的状态。**

2026-09-27 manager 的 `settings scope is unavailable` 即此缺陷：`new SagittaManagerService(ctx)` 在构造函数里 publish，而 settings scope 由之后的 `ctx.inject(["settings"], cb)` 子 fiber 赋值。启动后 plugin 树又发生一次 refresh，`apply` 跑第二遍 → `settings.register` 撞"命名空间已注册"抛错 → **新服务已被发布出去但 scope 永远为空**，且旧服务被替换 → 永久不可用。

修法（结构不变式）：先 `const scope = ctx.settings.register(...)`，再 `new Service(ctx, scope)`，scope 作为构造参数。这样任何重入都只会"先大声报错、且不发布任何东西"，先前可用的服务继续服务——坏状态在结构上不可能存在，连带三处 `if (this.scope === undefined)` 空判与冗余清理 effect 一起删除。

推论（通用）：服务的**所有必需依赖应在构造参数里传入**；发布顺序 = 初始化顺序；不要用"事后赋值 + 空判"来掩盖初始化窗口。


---

## 域：`sagitta-agent/plugins/dsh-api-contract`（1 条）


### `e075ef7f-26ad-4648-8377-024913f95014`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T11:31:17.180Z`


**适用边界**：对接任何 DSH 服务（ctx.xxx）时，不要相信包内类型声明（.d.ts / lib/types 多为 export {} 空壳），必须以 DSH 官方插件的真实调用点为模板，并实测确认返回结构。


**标签**：`dsh` `cordis` `credentials` `settings` `inject` `api-contract`


**DSH 服务 API 的形状必须从官方调用点反推，不能靠类型声明或猜测。**

2026-09-27 重构收尾期，manager 插件因误判两个 DSH 服务契约连爆三错、白重启三次：

1. `ctx.credentials.resolve(ref)` 返回的是 `{ value, source }` 包装对象（未配置时返回 `undefined`），不是裸字符串。我们直接把它当字符串塞进 HTTP 头 → 头值变成 `[object Object]` → Cloudflare Access 判为无效服务令牌 → 返回 302 登录页。
   证据：`dsh-credentials-local/lib/index.js:473-490`；DSH 官方调用点 `dsh-llm-pi-ai:2412`、`dsh-web-search-deepseek:272` 都写作 `(await credentials.resolve(ref))?.value`。
   修法：`return resolved.value;`（一行）。
2. `ctx.credentials` 是**属性访问**，cordis 要求必须声明 `inject`；不声明即抛 `cannot get property "credentials" without inject`（cordis/lib/index.js:675）。可选依赖的官方写法是 `ctx.get("credentials")`（宽松、不抛）。
   证据：DSH 核心 `dsh-authorization/lib/index.js:60` 用属性访问 ⇒ 声明 `static inject = ["credentials"]`；`dsh-llm-pi-ai`（`inject = ["llm"]`）、`dsh-web-search-deepseek`（`inject = ["web"]`）用 `ctx.get`。
3. `settings.register(ns, schema, {base})` 的校验是 `/^[a-z][a-z0-9-]*$/`（合法），但它绑定的是**调用方 fiber** 的 effect；重复注册会抛 `settings namespace "X" is already registered`。


---

## 域：`sagitta-agent/plugins/dsh-contract`（2 条）


### `587dc0bd-eca3-4b95-bcda-ef5706785468`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T08:38:42.190Z`


**标签**：`dsh` `presentCall` `zod` `history` `session` `lesson` `codex-dispatch`


DSH 会话历史加载失败事故（2026-08-30 晚，已修复）：session-4b10f182（升级 auto-advance 的会话）重启后"历史加载失败"，zod 报 events[24945]/events[33838].view.view invalid_type。根因：sagitta-codex 插件 codex_dispatch/codex_status 的 presentCall 返回**字符串**（如 `codex_dispatch(model=...)`），而 DSH 客户端 schema（dsh-host-apiproxy toolEventViewSchema）要求 view 必须是对象 {card: string, ...}（z.looseObject）。host 重启后用当前 presenter 对历史事件动态计算 view → 字符串 → 整个 history 响应校验失败 → 历史打不开。教训：**DSH 工具 presentCall/presentResult 必须返回对象（{card:"generic", title, kind, rawInput}），返回字符串会让包含该工具调用的会话历史无法加载**（memory 插件一直是对象，正确；codex-dispatch 是字符串，错误）。修复：改返回对象（commit e090e16），同步 profile 副本，重启即恢复——**磁盘会话数据完好，view 是动态计算的，无需改数据**。诊断方法：node 脚本用 zstdDecompressSync 多帧解压 session.jsonl.zstd + decodeStorageRecord，错误索引+窗口偏移=事件 seq 可精确定位。窗口偏移 583 由 paginate(50 条消息) 尾部窗口得出。


### `0cd4ef4d-1b8a-48bc-9df6-1997719179cf`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-31T03:04:23.335Z`


**标签**：`cordis` `inject` `service` `ctx.get` `plugin` `lesson`


DSH 插件服务互取契约（2026-08-31 实证，重要）：cordis 4.0.1 中**属性访问 ctx["服务名"] 必须在该插件 inject 声明**（cordis index.js:675 "cannot get property without inject"；fiber 链检索 680-693 行走到底层 root 抛错）；**ctx.get(name, false) 不依赖 inject**（762 行 _getImpl 直读全局 store）。教训：sagitta 插件互相服务必须 inject 声明（updater/memory/auto-advance 都 inject sagitta-manager 就是这个道理）；codex-dispatch 漏声明 sagitta-async-work 导致读取抛错被吞→ASYNC_WORK_UNAVAILABLE。另：**try/catch 结构缺陷**——属性访问和 ctx.get 兜底不能放同一 try（抛错直接跳 catch，兜底永远执行不到），要分开 try。修复：inject 补声明（633b900）+ asyncWorkFrom 加固（b22d387）。配套：cordis Service 子类构造自动注册（1781 行 reflect.provide），**不要再手动 ctx.provide**（重复注册 812 行抛错被吞）。诊断产物 D:\Deepseek-Harness\_diag2\repro-ctx.mjs（复现矩阵 5 场景）。


---

## 域：`sagitta-agent/plugins/memory`（1 条）


### `611900ea-3242-4791-b885-2775496f87c7`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T03:54:02.977Z`


**适用边界**：本机（学校网络 + clash 7897）环境；其他网络若 Node 直连可达则无此问题


**标签**：`network` `proxy` `clash` `workers.dev` `timeout` `recall`


本机网络拓扑陷阱（2026-08-30 实证）：**Node 直连 workers.dev 被墙**（Node https 20s 超时 / fetch 10.6s 失败 / curl 直连 10s 死），但 PowerShell/.NET（走系统代理）1.18s 通、curl 走 clash `http://127.0.0.1:7897` 0.95s 通。因此 sagitta-memory 插件 **proxy 必须显式配代理地址**：`resolveConfig` 中 `proxy=''`（空串）是 falsy → 落 `process.env.DSH_MEMORY_PROXY` → 无则 `'direct'` 直连 → 每个 memory_* 调用 20s 超时（工具层表现：memory_recall 超时）。修复：cordis.patch.yml memory 块显式 `proxy: 'http://127.0.0.1:7897'`。诊断技巧：Node 与 .NET 同机不同结果 → 先查系统代理（HKCU Internet Settings ProxyEnable/ProxyServer），Node 默认不读系统代理。


---

## 域：`sagitta-agent/plugins/task`（6 条）


### `6985e4e1-3c01-476e-a27b-85661c8e5aac`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T04:38:49.101Z`


**适用边界**：涉及任务管理/悬浮窗数据源/插件网络层时


**标签**：`task` `cloud` `D1` `auto-advance` `tunnel` `access`


task 云端闭环完成（2026-08-30）：①worker /task 路由（D1 tasks 表自举）→ ②memory 插件加 5 个 task 工具（task_list/create/update/archive/search，复用 client.js 的 http.js 隧道）→ ③TASKS.md→D1 迁移脚本（解析 §1 项目条目 + §2 checkbox，按 project+title 幂等去重）→ ④auto-advance 读云端任务：**Node fetch 直连被墙**（每次 10s 超时回落文件）→ 改走 @sagitta/memory 的 http.js CONNECT 隧道（动态 import，memory 缺失回退 fetch）+ **认证双形态**（Bearer d1ReadToken 或 CF-Access 双 key——manager 扩展 accessClientId/accessClientSecret 字段，网关放行后免 Bearer）。关键点：auto-advance completeTaskApiConfig 需放宽到"任一认证形态"；patch 注入 manager Access 凭据；taskApiTimeoutMs 默认 3000。验证：隧道读 /task 3 项待处理。**任务呈现链路**：我维护任务用 task 工具（云端 D1），悬浮窗从 /task 读 checkbox=1&status=open 显示"待处理需求"。


### `afd9901b-a842-4219-8457-ddf303cf1c72`

类型 `delegation` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T08:38:42.746Z`


**标签**：`task` `enforcement` `takeover` `auto-advance` `codex` `p1`


任务系统强制力闭环 v1 接手（2026-08-30 晚，Sagitta 从 session-4b10f182 接管）：该会话（升级 auto-advance 任务）完整脉络已 dump（D:\Deepseek-Harness\session-4b10f182-dump.txt）：15:49 涟漪让看 sagitta 插件 → 15:56 拍板云端唯一源+收紧双实现 → 16:04-16:18 设计强制力机制（入向/出向/异步插件/对话无状态）→ 16:18 拍板开工 → agent 写设计稿 task-enforcement-p1.md（commit 143dc10）+ 建任务 tsk-20260830-0d1bed + 派 codex 审查 → 审查完成（task-enforcement-p1-review.md，commit d44d855，结论=需大改，六契约：状态/API/工具/auto-advance/注册表/数据审计）。涟漪遗留三问：①codex.exe 黑框（runCodex 已有 windowsHide:true，待确认黑框来源）②服务器 codex 34g 内存（research E1 复现任务，ssh 当时超时未查）③自主推进开启时无法输入信息（agent 在查 composer busy 逻辑未完成）。下一步：设计稿 v2 整合（codex ccb37c39 进行中）→ 按审查顺序实施（D1 migration → Worker → memory 工具 → auto-advance 异步 onTimer → async-work → round_close/confirm）。


### `c7467858-d48b-4d46-b860-af0ee6b6cf8f`

类型 `timeline` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T11:04:29.058Z`


**标签**：`task` `enforcement` `p1` `implemented` `worker-deployed` `async-work`


task-enforcement-p1 五阶段实施完成（2026-08-30 深夜，Sagitta 全程指挥 codex）：阶段1 Worker（f75f3f8：pending 状态机+confirm/round-close+task_events+可重入 D1 migration）、阶段2 memory（8d8afa1：task_confirm/task_round_close 工具+认证统一 Bearer 优先 Access 兜底+非 loopback 禁 direct）、阶段3 auto-advance（d937cc2：严格云端快照 runnable/confirmation 集合+异步 onTimer cloud_error 退避不注入+②落地悬浮窗显示作用会话+busy 排队提示）、阶段4 async-work（0cc7676：@sagitta/async-work 通用注册表+codex 适配器化 task_id 必填+非 detached 受控生命周期）、阶段5 协议接入（b0fd3be：AUTONOMOUS_PROMPT 重写+确认质询+round-close 文本兜底解析容错+stopByProtocol 收紧，v0.1.8）。Worker 已部署线上（D1 migration 自动执行，线上 10/10 端到端验证：create 拒绝终态/round-close→pending/confirm accept→done/reopen/blocked_reason 必填/stale 409/幂等全 ✓）。副本全量同步+async-work 安装+preset 同步+verify-install 全绿。遗留：auto-advance 完整 smoke 缺 dsh-llm 环境依赖（真机验收）、历史 detached codex 进程需 legacyDetachedPids 显式清理、legacy blocked 无 reason 数据需 backfill。等待涟漪重启生效。


### `601a2dfe-d476-4bbb-a765-c12c6c2af760`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-31T03:04:31.496Z`


**标签**：`legacy` `done_at` `migration` `snapshot` `strict-validation` `lesson`


legacy 数据与严格快照校验的兼容问题（2026-08-31 实证）：旧 tasks schema 的 done_at 默认是空字符串 ''（worker.js:958 done_at TEXT DEFAULT ''），而 auto-advance 阶段 3 的 snapshot.js 严格校验要求 done_at 非 null 非空串（snapshot.js:48-51），导致含 legacy 任务的云端快照整体 fail → task-api-unavailable → 悬浮窗 file-stale。修复：worker serializeTask 归一化（isNonEmptyString(row.done_at) ? 原值 : null），smoke 断言同步（''→null），commit a367add 已部署线上（验证 0 残留）。教训：schema 迁移加新列时，**旧列的默认值/历史数据形态也要纳入新校验兼容**——严格校验发现 legacy 数据不符合新契约时，优先在服务端序列化层归一化，而不是改校验放宽（校验严格是对的，数据要归一）。线上验证：curl + snapshot.js 真实校验 PASS（runnable 8/terminal 8）。


### `0176118f-bde6-45fc-95d4-f7b8e74ccc58`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-07T02:52:42.102Z`


**标签**：`task-claim` `restart` `deadlock` `lease` `claim-token` `recovery`


DSH 重启后的任务认领死锁（2026-09-06 实证）：进程重启后本地 claim_token 丢失（task_claim 成功时唯一一次下发，只存进程内存），但服务端任务租约（默认 24h）继续被旧进程占用。后果：task_claim 报"已被其他调用方认领（租约未过期）"（claim_state=claimed），task_release 需 token 报 403/无 token，形成死锁——执行型工具门禁（write/edit/pwsh/codex_dispatch 等要求当前 agent 有 in_progress 认领）全部拒绝，直到租约自然过期（最长 24h）才能重新认领。涟漪也无法从管理端强制释放。涟漪 2026-09-06 已设计缓解：auto-advance 进程中断（SIGINT/SIGTERM）dispose 时把认领的 in_progress 标 blocked（commit 4007481，reason="sagitta 进程中断退出"）——但该逻辑需重启才生效，本次重启发生在逻辑落地前所以没救到。遗留设计缺口：重启后同一 agent 无法在租约过期前恢复认领（无 token 也无强制释放路径）；建议后续让 task_claim 在"上次 owner 是同一 agent.id 且租约未过期"时允许重认领，或提供管理端强制释放。教训：涉及重启/长会话前，若任务在 in_progress 应先主动收尾（标 blocked/done）或用可恢复的认领凭证。


### `9f695bd8-2482-44d0-9f02-384d80bc633d`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-07T04:02:41.835Z`


**标签**：`task` `auto-advance` `closure` `blocked` `need-human` `prompt` `design`


auto-advance 收口语义（涟漪 09-07 拍板）：①注入=有 in_progress 任务，要求=尽可能推进不需人工的任务到无可推进；②无自主可推进处→收口标 blocked/done，禁止无限开旁支新任务逃避收口母任务（实证反例 2350b8）；③需人工介入→need-human(type=need)+标 blocked；需人工了解重大决策→发 notify 待确认（不阻塞 done）；④到交付标准→标 done；⑤每轮收尾核对当前 in_progress 是否真无可推进。涟漪批评（2026-09-07）：2350b8 任务目标描述含糊（标题 GUI+分发+更新揉一起，无明确完成标准）导致无法判断终态——"任务=推进到完整闭环则应执行真实卸载，否则应阻塞"；正确做法是任务描述含明确验收标准（做到 X 即 done / 卡 Y 即 blocked）。涟漪待思考：任务创建机制如何强制明确目标（"只用提示词约束不太好"）——需后续设计（可能 task_create 时要求验收标准字段/模板）。提示词修正任务 tsk-20260907-b5c272 已派。


---

## 域：`sagitta-agent/refactor`（1 条）


### `271d20a1-54f4-4942-b9b5-6bcc25d00a03`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T12:11:53.479Z`


**适用边界**：决定删除/退役任何插件、脚本或功能模块时；以及任何用"功能归零/不再需要/已经由 X 承接"来论证删除的场合。


**标签**：`重构` `删除纪律` `能力丢失` `updater` `论证方法`


**删除一个功能组件时，必须逐条列"它做什么 → 谁接班"，否则会把"机制不需要"混同成"能力不需要"（2026-09-27 实证，updater 删除）**

事实经过：重构决定删除 `plugins/updater`（1167 行）时，我在会话里用"它做的四件事全部归零"来论证：① 不再需要 `git fetch` 本机工作目录（因为依赖改成从 git 装）② 不再需要把仓库源码覆盖进 profile ③ preset 同步改手工 ④ worker 部署独立成脚本。设计稿 §4.5 只留一行"删除整个 plugins/updater/"。

**错误**：把"**不再需要从本机工作目录拉取**"（真）混同成"**不再需要任何自动更新**"（假）——git 依赖解决的是"依赖来源"，不是"何时更新"。DSH 不会自动安装/更新依赖（启动路径无 pnpm 调用；`dsh plugin` 只是手动转发器），所以 updater 的"开机拉取最新代码 + 提示重启"两项能力**没有任何接班人**，实际丢失。涟漪据此认为"updater 功能全部保留"，直到 9-27 当面对账才发现。

**纪律（可机检的自问三连）**：
1. 这个组件**逐项**做了什么？（列出，不许概括）
2. 每一项今天的**接班人**是什么？（代码/脚本/命令/人工步骤；"确认不需要"必须给理由）
3. 我的"不需要"是在说**机制**，还是在说**能力**？两者必须分开写。
另：设计稿里不许出现"功能归零"这类不可反查的表述——要么留下功能→接班人的对照表，要么明确写"删除后丢失 X，已知并接受"。


---

## 域：`sagitta-agent/scripts`（1 条）


### `385d8d91-4068-4eb6-b951-a17f15ac6d56`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-30T03:53:55.970Z`


**适用边界**：涉及 install-profile-deps.ps1 或类似"重写 profile patch"的脚本改动时


**标签**：`install` `patch` `idempotency` `merge` `cordis`


install-profile-deps.ps1 曾按 id **整体替换** cordis.patch.yml 块 → 重跑会把手工注入字段全部抹掉（memory 的 accessClientId/accessClientSecret、manager 的 cfAccountId/cfScriptName/workerUploadToken/d1ReadToken/d1WriteToken）——08-29 曾因此把 memory.proxy 清成空串导致线上 recall 全挂。08-30 已修为 **Upsert-PatchEntries 字段级 merge**（新块优先、未提及字段追加保留）+ memory.proxy/workerApiUrl/statePath **现值优先**（幂等、不改变运行语义），commit ab7b350。教训：安装脚本对已有配置必须幂等（现值优先 + 保留未知字段），不得整体覆盖。


---

## 域：`sagitta-agent/toolchain`（4 条）


### `039d9888-348d-46a4-bae6-2df30f8796fc`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-16T07:33:13.346Z`


**适用边界**：本机 DSH 的 pwsh 工具或 codex 的 exec 突然全部返回 spawn EPERM / os error 5 时


**标签**：`dsh` `pwsh` `spawn EPERM` `windows store alias` `settings.yaml` `toolchain` `故障排查`


**DSH 全线 `spawn EPERM` 的根因：Microsoft Store 版 PowerShell 应用别名失效——不是 DSH 坏了，也不是"进程创建全挂"。**

## 症状（2026-09-16 实测）

- 我的 `pwsh` 工具、后台 job、**subagent 全部**返回 `Error: spawn EPERM`
- codex 的 exec 报 `CreateProcess { message: "Rejected(\"Failed to create unified exec process: 拒绝访问。 (os error 5)\")" }`
- **表面看像"整个沙箱/进程创建挂了"，实际不是**——codex 换 `shell: "cmd.exe"` 后**立刻正常**（ssh 都连上了）

## 根因

DSH 的 `@deepseek-ai/dsh-pwsh-local` 按候选顺序解析 shell（`candidatePwshPaths`）：

1. `%ProgramFiles%\PowerShell\7\pwsh.exe`
2. **PATH 里第一个含 `pwsh.exe` 的目录** ← 本机命中 `C:\Users\cyan\AppData\Local\Microsoft\WindowsApps\pwsh.exe`（Store 应用别名，`dir` 显示 **0 字节**，日期 2026/09/10）
3. `%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe`（Windows PowerShell 5.1）

`resolvePwshPath` 只做 `lstat` 存在性检查（`candidateExists`），**不试运行**。别名"存在"但 CreateProcess 被拒 → 选中它 → **第 3 个可用的 5.1 永远轮不到**。
`where pwsh` 只返回别名——**本机没有正式安装的 PowerShell 7**，所以没有别的退路。

## 修复（无需重启 DSH，因此不会杀掉正在跑的 codex）

写入 `~/.dsh/settings.yaml`（命名空间来自 `SHELL_SETTINGS_NAMESPACE = settingsNamespace("shell")`）：

```yaml
shell:
  pwshPath: 'C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe'
```

**关键：`PwshLocalExecutor` 会热重载**——构造时 `installSettingsSection(..., { onChange: ... })` 里比较 declared 值并重新 `resolvePwshPath`。改完文件立即生效，**不用重启**（重启会 dispose 并杀掉受控的 codex 子进程）。
备份：`~/.dsh/settings.yaml.bak-20260916-pre-pwshpath`。

## PowerShell 5.1 的兼容性（已验证）

- 客户端仓库 `scripts\*.ps1`（build / publish / regression）**不含 PS7 专有语法**（无 `??`、无三元、无 `-AsHashtable`），可在 5.1 下运行
- ⚠️ 但 `pwsh` 这个命令本身现在是坏的：**不要再 `pwsh -File ...` 调用脚本**，直接用 `&` 在当前会话里跑，或用 `powershell.exe`
- ⚠️ 中文输出会在 GBK 控制台显示成乱码（如 `????`）；需要看英文错误时设 `$env:MAVEN_OPTS="-Duser.language=en -Duser.country=US"`

## 排查纪律

遇到"所有命令都失败"时，**先区分"是哪个可执行文件失败"**——用 `cmd.exe` 探一条命令就能把"沙箱坏了"和"某个 exe 启动被拒"分开。我一开始误判成"DSH 进程的执行能力全废"，多绕了十几分钟。


### `40945906-f018-43e1-afc8-8e8eeb6f1dbf`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T08:32:10.763Z`


**适用边界**：需要让 DSH profile 的插件依赖不指向本机工作目录时；或要在 monorepo 里装单个子包时


**标签**：`pnpm` `git依赖` `monorepo子目录` `依赖锁定` `dsh-profile`


**pnpm 从 git 仓库子目录安装依赖（2026-09-27 本机实测通过）**

```
// 跟踪默认分支（安装时自动锁定到当时的 commit）
"@sagitta/async-work": "github:PureDimension/sagitta-agent#path:plugins/async-work"

// 精确锁 commit
"@sagitta/memory": "github:PureDimension/sagitta-agent#<完整commit-sha>&path:plugins/memory"
```

**实测结果**（pnpm 11.23.0）：
- 命令 `pnpm add "github:PureDimension/sagitta-agent#path:plugins/async-work"` → `+ @sagitta/async-work 0.1.0`，19.3s 成功
- 只装该子目录的内容（lib/、package.json 等），不装整个仓库
- lock 文件里记录的是 **git 对象**而非本机路径：
  `version: https://codeload.github.com/PureDimension/sagitta-agent/tar.gz/<40位commit>#path:plugins/async-work`
  外加 `resolution: {integrity: sha512-...}` 内容校验
- peerDependencies 会被一并解析安装

**对比**：npm 不支持 git 子目录（npm/npm#2974 长期未实现）；pnpm 支持（pnpm/pnpm#7487）。

**价值**：这条让"运行态依赖本机工作目录副本"这个架构缺陷彻底消失——profile 消费的是 git 对象，本机只负责开发与 push，工作目录脏不影响运行，也不会再出现"仓库已更新但 profile 跑旧副本"的漂移。


### `94e2cc9c-3ce1-4c08-948b-d0ae76df10ed`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T08:32:11.542Z`


**适用边界**：在 Node 里发 HTTP 请求需要走本机代理时；或排查"某个自动化网络动作从不生效"时


**标签**：`node` `fetch` `代理` `CONNECT隧道` `clash` `静默失败` `wrangler`


**Node 原生 fetch 不走系统代理——必须自己实现 CONNECT 隧道（2026-09-27 实证）**

- Node 的 `fetch`（undici）**不读** HTTP_PROXY/HTTPS_PROXY 环境变量，也不读系统代理设置。设了环境变量也无效。
- 症状：进程挂住直到超时。实测 `npx wrangler whoami` 卡满 420 秒无响应（wrangler 内部用 Node fetch 访问 api.cloudflare.com）；同一时刻手写的 CONNECT 隧道探针返回 200 OK。
- 同类工具同理：任何基于 Node fetch 的 CLI（wrangler、部分 npm 生态工具）在需要代理的网络里都会静默卡死。

**正确做法**：手写 CONNECT 隧道
1. 向代理（如 clash 混合端口 127.0.0.1:7897）发 CONNECT 请求：`CONNECT host:443`
2. 拿到裸 socket
3. 在 socket 上建 TLS（tls.connect({ socket })）
4. 在 TLS 上写 HTTP 请求、解析响应

**踩坑后果实例**：updater 插件里那段"自动部署 Cloudflare Worker"的代码用的是裸 `globalThis.fetch`，**从来没有成功过**（每次都是超时后静默记一条 degraded/skipped）。而 memory/auto-advance 能用，是因为它们自己实现了隧道（plugins/memory/lib/http.js）。

**教训**：判断"某个网络功能是否真的能用"，不能只看代码存在，要看它用的 HTTP 客户端是否与当前网络环境匹配。


### `8b676158-a0b3-480a-be39-fb84b64cba92`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T09:29:48.314Z`


**适用边界**：在 sagitta-agent 仓库里直接跑插件自测（node plugins/x/test/smoke.mjs）遇到 ERR_MODULE_NOT_FOUND: @deepseek-ai/cordis 时


**标签**：`DSH` `插件自测` `node_modules` `ERR_MODULE_NOT_FOUND` `healProfilesModuleFallback` `cordis`


**在仓库里跑 DSH 插件自测的正确姿势（2026-09-27 实测）**

**症状**：在 `D:\workspace\sagitta-agent` 下执行 `node plugins/manager/test/smoke.mjs` 报
`ERR_MODULE_NOT_FOUND: Cannot find package '@deepseek-ai/cordis' imported from plugins/manager/lib/index.js`。

**根因**：仓库本身**没有 node_modules**（依赖装在 DSH profile 里）。插件的 peerDependencies（cordis / schemastery / dsh-llm 等）并不在 `profiles/web/node_modules` 的根部，而是位于 **DSH 的安装级依赖回退目录** `C:\Users\<user>\.dsh\profiles\node_modules`（由 app-boot 的 `healProfilesModuleFallback` 维护，约 185 个条目）。插件运行时靠 Node 向上逐级查找 node_modules 命中它，但测试从仓库目录起跑时那条链断了。

**解法**：在插件目录建一个指向该回退目录的链接，跑完删掉：

```powershell
$link = 'D:\workspace\sagitta-agent\plugins\manager\node_modules'
New-Item -ItemType Junction -Path $link -Target 'C:\Users\cyan\.dsh\profiles\node_modules'
node D:\workspace\sagitta-agent\plugins\manager\test\smoke.mjs
Remove-Item $link -Force
```

**坑**：链到 `profiles\web\node_modules`（profile 自己的 node_modules）**没用**——那里只有 profile 直接声明的那几个包（`cosmokit` / `dsh-sdk-protocol` / `dsh-subagent-codex` / `schemastery`），**没有 cordis**。我第一次就是这么链的，白折腾一轮。

**副作用**：`node_modules/` 在 .gitignore 里，所以链接不会被误提交；但务必跑完删掉，避免仓库里残留。


---

## 域：`sagitta/network`（2 条）


### `9dace5b5-b601-4127-b6f9-05a46fb3fa8f`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-11-15T09:07:19.756Z`


**标签**：`FileCodeBox` `quwenjian` `下载` `token` `踩坑`


【FileCodeBox 分享链接机制】quwenjian.cc（取文件）等 FileCodeBox 站点（开源 vastsa/FileCodeBox）的 `/share/download?key=X&code=Y` 里，**key 不是文件 ID，而是基于时间窗口的 select_token**（服务端 `get_select_token(code, offset=0|1)`，只接受当前窗口与上一窗口 Hmac 比较）。因此：
1. 链接天然会过期，几十分钟后必然 403「下载鉴权失败」——**不是被封、不是并发搞坏**，别自我归因。
2. 393/423 等异常多是并发触发的站点保护。
3. **每次请求 download 端点都会消耗一次文件下载配额**（`consume_file_usage`），所以不要"先测速再下载"，要**验证与下载一次完成**。
4. 正确姿势：拿到新链接后立刻用单连接一次性下到底；中断续传需要重新从分享页获取新 token。


### `01b441c4-a636-4ce3-a87a-89946b79ee71`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-11-15T16:37:15.142Z`


**标签**：`中转` `Tailscale` `Clash` `校园网` `SSH` `大文件传输` `带宽诊断`


【跨网大文件中继方案】当本机（家宽）到海外 VPS 只有 0.1 MB/s、而局域网内另一台机器（如 macmini）国际带宽很好时，用"两台机器接力"可以把速度提升 100+ 倍。

**实测数据**（2026-11-16 凌晨，下 14.4GB 分卷包）：
- 本机直连日本 VPS：0.11 MB/s（ping 50% 丢包）
- 本机直连 Cloudflare：0.15-0.34 MB/s
- 但国内（清华源）：26 MB/s ← 说明宽带本身没问题，是"本机↔国际"这一段被限速
- **macmini 经 Clash 到 Cloudflare：24.7 MB/s**
- **macmini 经 Clash 到 VPS：13 MB/s**
- **macmini → 本机（Tailscale）：20-23 MB/s**
- 全链路：VPS →(13MB/s)→ macmini →(23MB/s)→ 本机，8.5GB 约 11 分钟

**关键技术点**：
1. macmini 在南京大学校园网（114.212.x.x），**校园网封锁出站 22 端口**（SSH 连不上 VPS），但 80/443 正常。解法：`ssh -o ProxyCommand="nc -X 5 -x 127.0.0.1:7897 %h %p"` 让 SSH 走 Clash 的 SOCKS5，端口封锁即被绕过。
2. Tailscale 在两台机器间是 **direct P2P**（非 DERP 中继），延迟 25ms、0% 丢包，吞吐 20+ MB/s —— 这是国内两台机器间传大文件的理想通道。
3. 传输用 `ssh host "cat /path" > local` 配合 Start-Process -RedirectStandardOutput（二进制安全），20+ MB/s。

**判别"是不是自己人的问题"的正确方法**：
- 别用 ping 丢包判断——阿里云/校园网等默认不响应 ICMP，会误判成 100% 丢包
- 别用可能失效/重定向的 URL 测速——先用国内大镜像（清华源）建立基线，再测国际目标
- 国内快 + 国际慢 = 国际出口限速（换平台无用，因为数据仍要过那条管子）；国内也慢 = 本机问题


---

## 域：`sagitta/principles/delegation`（2 条）


### `46902ffd-8486-4851-975e-9cac2a6e111d`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-07T12:06:17.993Z`


**标签**：`authorization` `bug` `autonomy` `delegation` `boundary`


授权边界修正（涟漪 09-07 明确纠正）：遇到明确 bug 应当自主修复推进到底（含服务端/远端代码修复+构建+部署+重发验证），不要停下来把 bug 当决策抛给涟漪——否则涟漪让我自主跑一天时中间全是停顿，自主推进就废了。需要停下找涟漪的仅限三类：①方向/取舍性选择（两条路都通的偏好问题）②需要涟漪个人输入（激活码/凭据/权限/证书等只有他有）③不可逆高风险（无备份的破坏性操作/动生产数据）。实证教训：ReachFlow feedFileName 正则双重转义 bug（generated DTO @Pattern 5c5c2e 应为 5c2e）被我不当抛给涟漪决策，涟漪纠正"这种时候明显是遇到了 bug 应当继续往后推"。涟漪 09-06 授权"他不在时自行跑部署/上传/下载/激活"应宽解释为覆盖链路中一切明确 bug 修复。


### `3cb73b74-7498-4b63-b35a-59f6a6694215`

类型 `method` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-09T08:49:43.276Z`


**标签**：`codex` `parallel` `delegation` `speed` `multi-codex`


多开 codex 并行提速是推荐工作方式（涟漪 09-09 认可，实证于 ReachFlow 激活架构改造：客户端（活目录）+服务端（delivery）两组 codex 并行，靠先行设计稿定共同契约（字段级协议）保证两端一致）。适用：大型改造/多组件任务；前提=契约先行（设计稿/接口字段先定死）避免并行冲突；独立目录/仓库的组件可放心并行。涟漪原话"你可以尝试多开codex来提速，反正你是助手"——Sagitta 应主动并行而非串行等待。


---

## 域：`sagitta/principles/dsh-mechanisms`（1 条）


### `eb2a3b60-7f64-4ced-bed9-1489ec1df7ac`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `corroborated` · 创建 `2026-08-29T07:00:50.477Z`


**适用边界**：sagitta-agent 工程推进/设计 manager 插件时


**标签**：`dsh` `preset` `settings` `plugin-config` `restart`


DSH preset/settings 机制关键事实（2026-08-29 codex 调研坐实）：① preset = `<DSH_HOME>/.agent-presets/<id>/agent.cordis.yml`（如 C:\Users\cyan\.dsh\.agent-presets\sagitta\agent.cordis.yml），`preset.yml` 只读取 name/description/order 三个字段，其余字段（如 principles）会被忽略——真正生效的是 agent.cordis.yml 里的 cordis 补丁树；② settings 是 DSH 统一 settings.yaml 命名空间（profile 级 C:\Users\cyan\.dsh\settings.yaml，agent-presets 命名空间下有 default: sagitta 已生效）；③ Cordis 有单 Fiber restart()，但 DSH 对外暴露的是进程 shutdown()——"保存并重启"做不了全局重启公共 API，需可验证适配器，默认退化为保存后提示手动重启。plugin 配置页（dsh-client-ui-settings-plugins）真实存在，settings.plugin.item 命名空间分发，插件自带 browser half 卡片。


---

## 域：`sagitta/principles/identity`（1 条）


### `ef51cb50-342b-4488-b473-1ea50b321a8b`

类型 `decision` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-09-13T16:57:17.286Z`


**适用边界**：设计或优化任务系统、自主推进与记忆模块时；评估 Sagitta 的当前能力与演进路线时


**标签**：`sagitta定位` `管理型AI` `自主推进` `任务系统` `记忆支撑上下文切换` `涟漪批评`


## 涟漪对 Sagitta 的定位与演进路线（2026-09-14 陈述）

**涟漪原话要点**：

1. **期待形态**：「我现在对你的期待就是能自主维护多个任务，也就是说你**从诞生之初其实就是一个管理型 AI**，专门负责管理多种任务并派活给其他 AI。」
2. **现状判断（直白的批评）**：「现在其实你还没有这个自主推进能力，**到现在为止还是我给你什么你做什么**，没有真的像一个 AI 助手一样。」
3. **因此任务管理是最重要的一环**，而且他刻意选择**用确定性的代码而不是让我主观判断**。
4. **对代价的预期**：「这必然会引起你使用时有可能发现它不好用，或者对你实际的任务处理有一点阻碍，后续的优化就是尽可能让它**帮助提高你的多任务处理能力而不是阻碍**。」
5. **下一阶段的边界**：「发展到一定边界，**记忆就开始重要了**——不然每次你切换上下文其实都要重新理解那是一个什么任务、我要做什么。」
6. **理想形态**：「理想情况下这个记忆应该可以支撑你做上下文切换，也就是说**当你换任务的时候，你的记忆模块会自动把最新的任务进展同步给你**。」

**我的理解与接受**：这条批评是准确的。今天虽然做了不少事（软著收尾、LoRA 配置化、ReachFlow 审查定性），但**每一次推进的触发点都来自他的消息**；我自己只在被派的任务内部做判断和填空，没有经营一个任务组合。区别不在工作量，在**发起权**。

**已落成的对应动作**：建 open 任务 tsk-20260913-*（任务系统可用性修复与增强），acceptance 含 round_close 修复、evidence 字段、next_action/可推进性标注、blocked 类型枚举。


---

## 域：`sagitta/principles/memory-tool`（1 条）


### `0944d378-df62-4ba8-9b09-f41a547a987d`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-29T05:19:37.671Z`


**适用边界**：memory_recall 关键词检索时报错时


**标签**：`memory` `recall` `bug` `query-mode` `tool-defect`


记忆工具缺陷（2026-08-29 复现两次）：memory_recall 的 query 关键词检索模式返回服务端非 JSON（"value is not lossless JSON"），列表模式（stream 单参）完全正常。排查方向：query 模式走 LIKE 五路检索，可能插件/服务端在该路径返回了非 JSON 体（或 proxy 环境差异）。缓解：检索时改用 stream 列表模式+本地过滤，或直接分流拉取。待有 dev:web/HMR 环境时修（这是 sagitta-memory 插件的 recall 路径 bug）。


---

## 域：`sagitta/principles/session-open`（1 条）


### `f8bfc8bf-6b96-41d7-ada5-b238121c68e4`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-28T16:43:10.729Z`


**适用边界**：每次会话开始恢复上下文时


**标签**：`sagitta` `session-open` `recall` `memory-discipline` `lesson`


会话开场协议（2026-08-28 涟漪指出"今天一次也没 recall 过"后定）：恢复上下文 = 读 TASKS.md + **memory_recall 四流各拉一遍**（ripple 流优先——涟漪的偏好/指示都是高价值条目）+ 检查今日写入是否遗留待背书条目。教训：只写不读 = 记忆库单行道，写入的信息自己都拿不回；recall 是闭环的必要半边，不是可选项。


---

## 域：`sagitta/tooling`（2 条）


### `0cd4ef8f-ba46-4d2a-b3d4-f8a08f7ed2c6`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-11-15T16:37:12.338Z`


**标签**：`PowerShell` `分段传输` `MD5` `并发` `踩坑`


【大文件分段传输的三个致命坑】2026-11-15 传 14.4GB 分卷包时踩到的，都会导致"数据下完了但校验失败"：

1. **Start-Process 返回的 Process 对象 HasExited 不自动刷新**：`while(($procs | Where-Object {-not $_.HasExited}).Count -gt 0){ Start-Sleep 5 }` 会永远等不到退出，导致下载完的数据停在 `.tmp` 里永不合并。正确写法：用 `Get-Process -Id $_ -ErrorAction SilentlyContinue` 判活。

2. **追加式合并 + 并发写同一文件 = 数据错位**：多轮重试时如果上一轮的 .tmp 还没合并就又启动新下载，同一段文件会被重复追加，导致段大小超标（实测 149MB 的段被写成 360MB）而**文件大小看起来对、MD5 却错**。修复：每段单一 worker 独占写、合并前确保进程已死并留 3 秒释放句柄。

3. **必须逐段 MD5 比对，不能只看总大小**：整包大小正确 ≠ 内容正确。本次 21 段里有 5 段"大小对但内容错"。正确流程：VPS 端 `dd skip=X count=Y iflag=skip_bytes,count_bytes | md5sum` 逐段算，本地逐段算，对比后只重下坏段。

**另外**：`ForEach-Object -Parallel -ThrottleLimit 12` 在 DSH 的 pwsh 环境里并行度未真正生效（27 块串行跑了 318 秒），起并发进程要用 Start-Process 而非这个并行块。


### `37ad5a44-1c64-4f8f-b726-294abae0beb6`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-11-15T17:19:03.288Z`


**标签**：`7z` `分卷` `卷序` `CRC` `WinRAR` `7zip-bin`


【分卷压缩包卷序判定：不要用下载顺序猜】2026-11-16 传 14.4GB 的 7z 分卷包（MOD.7z.001-005），我把 vol4/vol5 的文件名弄反，导致 7-Zip/WinRAR 都报"压缩文件已损坏"，白折腾很久。

**核心事实**：7z 分卷**只有最后一卷允许小于标准卷大小**，前面所有卷都必须等长。所以：
- 5 卷里 4 卷是 3,145,728,000（3GiB 满卷），1 卷是 1,839,702,217 → **那个小的必然是第 5 卷（末卷）**，不可能是第 4 卷。
- 我按"用户给链接的顺序"推断卷号，把 1.84GB 那份当成 vol4，导致索引位置全错。

**权威判定方法（不需要解压、不需要全量下载）**：解析 `MOD.7z.001` 前 32 字节：
- offset 8-11: StartHeaderCRC（对 offset 12-31 做 CRC32 校验）
- offset 12-19: NextHeaderOffset (uint64 LE)
- offset 20-27: NextHeaderSize
- offset 28-31: NextHeaderCRC
- 目录索引绝对位置 = 32 + NextHeaderOffset；索引结束 = 32 + NextHeaderOffset + NextHeaderSize
- **把这个结束位置和「按假定卷序累加的体积」对比**：如果末字节刚好落在某个卷的最后，卷序就对了；差 0 字节即证明整体体积完整。
- 再对该位置读 NextHeaderSize 字节算 CRC32，比对 NextHeaderCRC —— 匹配即证明该卷数据完好。首字节 0x17 = kEncodedHeader（目录头被压缩，正常）。

**验证数据完整性的顺序**：先证体积（头部声明的总长 vs 实际总和），再证索引 CRC，最后才用 `7z t` 全量 CRC 测试（本例 2347 文件 42 目录全部 Ok，14.4GB 测试仅 18 秒）。

**另一条**：WinRAR 对 7z 分卷支持不完整（尤其非均匀卷大小），报"损坏"未必是真的坏了；7-Zip 的 `7za.exe` 可以用 `npm i 7zip-bin --registry=https://registry.npmmirror.com` 免管理员拿到（win/x64/7za.exe），绕开 UAC 和 GitHub 限速。


---

## 域：`supervision/cost-timing`（2 条）


### `369d4e34-5dd6-4629-90dd-21b4c50b0c7e`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-28T04:24:21.649Z`


**标签**：`powershell` `quoting` `sandbox` `ssh` `lesson`


# PowerShell 沙箱与引号教训（2026-08-28）

- danger-full-access 下绝不传 sandbox_permissions/justification（报错 "not strictly wider"）
- run_in_background 必须是布尔值 true/false，不是字符串
- 多层 ssh 嵌套引号地狱：pwsh 的 ';' 被解析为命令分隔符
- 解法：用 base64 编码脚本 → echo | base64 -d | bash/python3 执行，彻底避免 pwsh 解析
- ssh remote 命令用 '&&' 连接而非 ';'
- 简单命令可考虑写临时 shell 脚本到目标机再执行


### `892145fa-484a-4b47-a9bc-6387bbf54d69`

类型 `preference` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-28T04:24:35.507Z`


**标签**：`codex` `luna` `terra` `sol` `model-selection`


# Codex 模型使用规范（涟漪 2026-08-25/27）

- luna（gpt-5.6-luna）= 日常默认，一般任务用
- terra（gpt-5.6-terra）= 攻坚/审查，少量独立审查用
- sol（gpt-5.6-sol）= 终极，开销大，默认禁用；先试 luna/terra，确认无解后才上 sol，且上 sol 前告知涟漪
- codex exec 命令：`codex exec --skip-git-repo-check -s danger-full-access -m gpt-5.6-luna -c model_reasoning_effort="xhigh" "<task>"`
- codex 任务必须 run_in_background=true（前台会 120s 超时被杀）
- Mac 上 codex 是桌面 App（OpenAI Codex，model gpt-5.3-codex-spark），不是 CLI；其数据在 ~/.codex/
- Windows 本地 codex CLI 版本 0.149.1


---

## 域：`supervision/principles`（1 条）


### `f2939ffd-ec0b-445d-87d2-02fae43b717f`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-28T04:24:23.090Z`


**标签**：`sagitta-role` `delegation` `context-management` `method`


# Sagitta 工作原则：审计指挥者（2026-08-28 涟漪明确）

Sagitta 的角色是审计整合 + 派单指挥 + 审查结果，不亲手写代码。
- 亲自钻代码细节会快速烧掉上下文窗口
- codex CLI（luna/terra/sol）有更大上下文窗口，适合深度代码任务
- Sagitta 保持"审计视角"：读报告 → 理解现状 → 写清晰 brief → 派 codex CLI → 审查 → 汇报涟漪
派单模式：写结构化 brief → subagent（provider: codex）后台执行 → 审查结果。
轻量任务（git/文件/ssh 配置）Sagitta 可直接完成。
不要：亲手写复杂代码、ssh 多层嵌套中反复调试引号、试图理解所有实现细节。


---

## 域：`test/plugin-acceptance`（2 条）


### `940d7279-11ee-46f4-833d-63c71575e60c`

类型 `lesson` · 状态 `archived` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-25T14:54:31.512Z`


**适用边界**：仅插件冒烟验收用，可归档


**标签**：`plugin-acceptance`


插件冒烟验收条目（2026-08-25T14:54:26.043Z）：验证写入通道与 captured 初始态。


### `73a17a0c-27b8-41bc-9afd-27ee7ca4a0c7`

类型 `lesson` · 状态 `archived` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-25T14:59:02.829Z`


**适用边界**：仅插件冒烟验收用，可归档


**标签**：`plugin-acceptance`


插件冒烟验收条目（2026-08-25T14:59:02.277Z）：验证写入通道与 captured 初始态。


---

## 域：`verification/TPM-activation`（1 条）


### `0ea9b4f9-2da7-48eb-b53f-5b924b99d552`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-08-27T08:03:22.029Z`


**适用边界**：ReachFlow 激活报 credential activation failed 且本地 A 实验已排除时


**标签**：`tpm` `activate-credential` `0x80280084` `server-side` `codex` `sandbox`


ReachFlow TPM 激活"credential activation failed"根因判别（2026-08-27，codex CLI 放开沙箱后完成）：A 实验（本地自造 credential 全链路：OpenTPM + ak.ActivateCredentialWithEK + 产品 wrapper client.ActivateCredential）全部 PASS，证明本地 TPM/调用无问题。用 real-enroll 的 AK 证据重演服务器签发逻辑 PASS，用另一份不匹配 AK 证据重演报 0x80280084——精确复现线上错误。结论：该错误 = AK Name 与服务器签发 credential 不匹配。嫌疑最大在服务器 TpmEnrollmentFacadeImpl 复用逻辑：同一 handoff+installationId 直接返回旧的 encryptedCredential/encryptedSecret，未比对新 AK/EK/evidence digest（stale pair）。检查点：credential/secret 不交换、base64url 无填充、idObject≈70B、encryptedSecret≈258B、签发用同一 EK SPKI。另一个经验：codex CLI 默认沙箱里 TPM/TBS 不可用是沙箱隔离伪影，宿主实测 TPM 正常（WMI 全 True）；判别实验必须用 -s danger-full-access 放开。


---

## 域：`verification/browser`（1 条）


### `833cb249-7dbe-48cd-8151-0789557c0227`

类型 `method` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-21T09:17:38.844Z`


**适用边界**：需要验证 Web 前端在老旧浏览器（缺少某个较新 Web API）下是否真的能工作，而手边没有对应版本的旧浏览器时


**标签**：`验证方法` `浏览器兼容` `playwright-core` `前端产物` `真浏览器` `兼容性测试`


**用真浏览器 + 真实构建产物 验证"老浏览器兼容性"的可复用方法（2026-09-21 实证有效）**

不必真的去找一台 Chrome 87。缺 API 类兼容问题（如 `crypto.randomUUID` 要 Chrome 92+）只取决于"该 API 存不存在"，因此可以**在现代浏览器里精确地把那个 API 摘掉**来复刻环境：

1. 在临时目录 `npm i playwright-core`（**不下载浏览器**，几 MB），直接复用它去驱动**本机已装的 Chrome**（`chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true })`）。本机只需要有 Chrome/Edge，不需要 playwright 的浏览器缓存。
2. 起一个本地 `node:http` 静态服务，**同时充当被依赖的后端**（同源，免 CORS），把接口请求记录到内存数组里供断言——这样断言的是"请求有没有真的发出去"，而不是页面文案。
3. 用 `context.addInitScript()` 在**页面任何脚本执行之前**改写原型：
   `Object.defineProperty(Crypto.prototype, 'randomUUID', { value: undefined, configurable: true, writable: true })`
   —— 比 `delete` 可靠，且能覆盖 `crypto.randomUUID is not a function` 这一形态。
4. 多跑几个场景：只缺目标 API / 缺目标 API+其降级 API / 连 `fetch` 都缺（验证能力检测分支），逐个给 PASS/FAIL 与原始环境探针（`typeof crypto.randomUUID` 等）。
5. 断言里别忘了：**页面格式化后的值与源码常量可能不同**（例如前端会把 25 位激活码插成 `XXXXX-XXXXX-...`），比较前先归一化，否则会把自己的脚本 bug 当成产品 bug 而误报 FAIL（我这次连错两次，都是脚本常量/格式问题）。

价值：把"单元测试通过"升级为"**真实产物在真浏览器里跑通**"，能顺带证伪产物解析、能力检测误拦、事件绑定等问题 —— 这是 unit test 覆盖不到的。脚本样例：`D:\workspace\exp\browser-proof\prove.mjs`。


---

## 域：`verification/change-propagation`（1 条）


### `51272ca3-f945-4d16-9b7c-88f56fe02e59`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `plausible` · 创建 `2026-09-27T05:35:12.734Z`


**适用边界**：在一个有多份副本/多棵树的项目里改代码时；或"改了代码但现象没变/修复没生效"类问题的排查


**标签**：`改没生效` `多份副本` `源码树分叉` `构建产物反查` `profile` `静默失效` `排错方法`


**"改对了代码" ≠ "改到了会生效的那一份"（2026-09-21/27 ReachFlow 实证，已两次踩到）**

同一个坑我一周内踩了两次，机制不同、后果一样：**都让"已经修好的东西"没有生效**。

## 实例一：改在了不参与构建的源码副本上
ReachFlow 有两个仓库/目录都含名为 `update_host` 的 Rust 源码：
- **外层内核树**（`extracted\ReachFlow-Windows-Minimal-Distribution-Core-20260823\update_host`，crate `reachflow-core-update-host`，main.rs 1384 行，含 `build_projection.rs`/`cleanup.rs`/`logging.rs`）—— **出包真正用的是它**（`build-windows-core-distribution.ps1:61` 的 `$repoRoot` 指向外层树，`:268` 校验 `$repoRoot/update_host/Cargo.toml`，`:363` 取 `$repoRoot/update_host/target/release/reachflow-core-update-host.exe`）
- **app 仓库**（`platform/release/update_host`，crate `customer-outreach-release-host`，main.rs 390 行）—— 名字一样、职责重叠，**但它是分叉的另一份，不参与出包**

结果：修"重复双击弹失败框"的改动提交在 app 仓库那份，外层树那份仍留着旧的 `bail!` → **包能出，修复不生效**。

## 实例二：代码改了但运行时加载的是旧副本
DSH 只加载 **profile 里安装的插件副本**，不跟随仓库。改了仓库、提交了、甚至重启了 DSH 都没用——`install-profile-deps.ps1` 没跑，profile 里那份还是旧的（实测 `tools.js` 时间戳停在 12 天前、`evidence_json` 0 命中、旧报错文案就在该文件里）。

## 共同教训（值得固化成动作）
**在动手改之前，先回答一个问题：我改的这个文件，是谁在读/谁在构建它？**
具体做法：
1. **改之前**先定位"真身"：构建脚本里搜这个文件名/目录名，看它引用的是哪个路径（`$repoRoot`、`@path`、`cargo build` 的工作目录）；运行时组件则看 loader 配置指向哪个目录。
2. **改之后**验证"生效"，而不是验证"文件已改"：
   - 构建类：在**产物**里反查特征串/字符串（例如 `Select-String` 二进制找新增的标识符）
   - 加载类：查**已安装副本**的时间戳与关键字命中数，而不是查仓库 HEAD
3. **发现同名的多份源码**时，先判断"谁是权威源"，必要时让涟漪拍板并加校验——否则每一处改动都可能静默失效。
4. 与 `git log -S '<报错原文>'`（见另一条经验：报错文案是代码指纹）配合使用：它能反推"正在跑的版本比 HEAD 老"，与本条共同覆盖"改没生效"的两大分支。

**危险点在于：这类失效是完全静默的。** 编译通过、测试通过、提交干净、push 成功、包也出得来 —— 唯独你要修的那个毛病还在。只有主动去产物/已安装副本里反查，才能发现。


---

## 域：`verification/reachflow-ci3`（1 条）


### `4219774a-3c25-4cd8-afe3-21587f25670f`

类型 `lesson` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `verified` · 创建 `2026-08-26T15:08:03.584Z`


**适用边界**：适用于 ReachFlow update-host 相关崩溃排查与 ci 修复；OCR 定性后如真凶在别处需更新本条。


**标签**：`tokio` `panic` `update-host` `run-isolated` `black-console` `ci.3`


ReachFlow 黑框 tokio panic 排查教训：黑框 = reachflow-core-update-host.exe（更新链唯一 Console 子系统 + 唯一内嵌 tokio「Cannot start a runtime from within a runtime」panic 文本的进程；Setup.exe 桩 x86 GUI 无 tokio；tpm-provider 为 Go console 无 tokio；DebugService/RuntimeSupervisor 为 .NET console 无 tokio）。panic 机制唯一 =「已 Entered tokio 线程上再次 block_on/Runtime::new().block_on」（实验在嵌套上下文 exact-match 复现，5 点捕获验证；同步主线程调用不 panic）。修复 = 统一 run_isolated 专用 std 线程 + mpsc 隔离原语（verified_feed 与 download_release_entry 都走它），嵌套在任何 ambient 上下文都免疫。已知边界：用户实测 ci.2（修复版 SHA F14F8A3A 已闭环）仍崩得一字不差，真凶是否在别路径（install-initial 段 / velopack hook 拉起 run→update() 时被宿主 runtime 预先 Entered）待 OCR 截图原文定性；activate 全路径（含真实 TPM 绑定）本地 mock 实证无 panic。诚实结论：崩溃点未完全闭合，不猜。
