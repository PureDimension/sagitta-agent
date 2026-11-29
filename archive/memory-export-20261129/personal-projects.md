# 记忆导出：personal-projects（3 条）

> 导出时间：2026-11-29T06:02:57.058Z　来源：sagitta-memory Worker v1.6.0 / D1

> 本文件由 `memory-export-20261129.jsonl` 自动生成，原样保留字段，未做任何改写。


---

## 域：`(无域)`（2 条）


### `eb94e8af-2fb0-4969-9361-8ef7667a03d2`

类型 `project` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-08-26T04:19:17.648Z` · `pinned`


**适用边界**：涉及 Celis/星伞/人格化 AI 设计时


**Project Celis（星伞计划，涟漪的个人 AI 人格实验）**：核心教训=人格独立性失败源于模型始终把一切重解释为"如何更好回应用户"——漂亮模块名造不出主动性。设计期望：世界层自己活（零 token 推进）、NPC 有独立 agenda、人生突变来自她的选择×世界的撞击（突然创业这种轨迹变化，对话 AI 编不出来）。三支柱：①意识昂贵世界便宜（世界层零 token、意识层仅事件/对话唤醒）②连续性≠持续运行（状态快照+唤醒重建）③唤醒权归她的节律而非用户输入。曾讨论：token 担心真实但涟漪确认"这不是陪聊，提问要出于真好奇"。


### `e12ed094-e965-43b1-aa11-37d8318fcba1`

类型 `project` · 状态 `corroborated` · score `2` · 来源 `ripple` · 证据 `plausible` · 创建 `2026-08-26T05:10:54.458Z` · `pinned`


**适用边界**：涉及 Celis 本地状态/继续开发时


**Project Celis 本地落地快照（2026-08-26，从学校 Mac 100.78.140.13 经 Tailscale DERP 拉取）**：本机 `D:\ProjectCelis\` 已就位——`arch_bundle\`（架构评审包 26+209 条目全）、`workspace\ProjectCelis\`（主项目精选：顶层 12 文件 + config/ 10 文件 + prompts/ 59 文件 + personas/ 844 文件 89 目录 已落地）、`ProjectCelis_langgraph_architecture_bundle.zip`（209 条目完整）、`_staged\`（续传 tar 批次中：bundle/main/pA 已到）。**结构**：QQ → NapCat(3001 WS) → NcatBot(host.docker.internal:3001/6099) → LangGraph(127.0.0.1:8123 /runs/wait) 桥接；核心目录 napcat/ncatbot/langgraph。**未拉（只读不传输，硬纪律）**：`.git` 13G（含 bge 模型 2.1G+历史）、`.env`（含密钥）、napcat 201M、runtime 日志、Sagitta-Agent（Pydantic 开源 clone 无关）。**当前状态**：QQ 登录正常、链路跑通、单消息测试态；personas 续传已基本完成、langgraph/ncatbot 源码批待 codex 最终确认。**待办**：整理 git 存档（涟漪已指示"搞回来整理之后 git 存档继续开发"）。


---

## 域：`projects/reachflow/distribution/windows-build`（1 条）


### `8d62c328-1215-4bac-a137-353f98ff02b9`

类型 `project` · 状态 `captured` · score `0` · 来源 `sagitta` · 证据 `verified` · 创建 `2026-08-26T04:30:59.007Z`


**适用边界**：2026-08-26 构建机现状；证书/go 安装后需重查


**标签**：`reachflow` `ssh` `dotenv` `windows-build` `reconnaissance`


ReachFlow Windows 分发链路阶段1/2侦察（2026-08-26）：本机 `D:\workspace\ReachFlow-overlay-20260826` 无 `.env`（需从 .env.example 创建，7 个必填字段待填）。SSH 指纹精确匹配：服务器已装受限公钥 `SHA256:RIPZ56Mtwccz51w9BUlbgvRMfOibKt2400h+CjMK6EE`（标注 xdk-notebook）= 本机 `C:\Users\cyan\.ssh\id_ed25519`→ 私钥直接用 id_ed25519，`reachflow-release` 定向键从未生成即可。工具链：dotnet 8.0.424 ✓、rustc/cargo 1.98.0 MSVC ✓、vpk 1.2.0 ✓、VS2022 BuildTools ✓、scp.exe(OpenSSH 9.5p2, 支持 -O) ✓；缺 go（PATH 无）、PowerShell 仅 5.1（需 7+）、无 Authenticode 签名证书（CurrentUser\My 及测试根均无）、无 python3。known_hosts 存在两个候选 host：47.100.101.8 与 100.78.140.13(Tailscale 段)，SSH 真值待管理员确认。
