# Sagitta 任务管理（v3 · 2026-08-30 分级管理）

> **主线 = sagitta-agent 单仓库自举工程**（涟漪 2026-08-29 拍板）。
> **分级**：🔴 P0 阻塞（卡主线，需涟漪/外部资源）／🟠 P1 主线（sagitta-agent 推进）／🟢 P2 支线（ReachFlow 等）／⚪ P3 日常（插件维护巡检，**无待办即已完成**）。
> 结构：分类 → 项目 → 条目（宏观一行 + 内嵌描述）。面板按项目分组显示最新事项。
> 分区：§1 项目树 / §2 汇报箱（涟漪查看，只放未完成行动项）/ §3 改动日志（留档可回滚）/ §4 速查。
> 维护纪律：任务完成立即勾掉/移除 §2 checkbox（auto-advance 只显示 `[ ]` 项，勾掉自动消失）。

---

## §1 项目树

### 1A Sagitta 自身 → sagitta-agent 单仓库自举（🟠 P1 主线）

- ✅ **设计文档** `exp/sagitta-agent-design.md`（666 行）· 08-29 完成
  ∟ 四插件树：plugins/{manager,memory,auto-advance,updater}/ + presets/sagitta/ + worker/（参考环境，GitHub 不代部署）+ scripts/（install.ps1 等幂等脚本）
  ∟ **拍板输入包** `docs/decision-input.md`（仓库内，commit `e4913e7` push ✅）· 六项决策实证+选项+推荐+涟漪最小动作表（拍板①⑤⑥后可立即执行，②③④确认即办）
  ∟ **P1 task API 草案** `docs/task-api-p1.md`（仓库内，commit `e156032` push ✅）· 拍板⑤执行输入：D1 `tasks` 表（id/project/status/priority/checkbox/stream/body/archived，对齐 memory v1.3 契约）+ REST `/task` 路由（GET/POST/PATCH/DELETE/search，read/write Bearer 分流复用 manager apiConfig）+ C1-C2 退场时序（API 优先 + TASKS.md 文件 fallback → 7 天无故障后归档降级）；涟漪一句"照草案执行"即可开工
  ∟ **P1 实现完成**（commit `af668f5` push ✅，08-29）· pwsh-11：worker.js 新增 /task 路由全套（GET 列表?project/stream/status/checkbox + GET {id} + POST 新建 + PATCH 部分更新 + DELETE 软删→archived + search LIKE；读走 D1_READ_TOKEN 写走 D1_WRITE_TOKEN 未配置回退 AUTH_TOKEN；/mem 兼容保留）+ schema.sql 追加 tasks 表+三索引 + worker/test/smoke.mjs 冒烟过；pwsh-12：auto-advance service.js+index.js API 模式（优先级：显式配置 > manager apiConfig > tasksPath 文件 fallback；GET /task?checkbox=1&status=open Bearer d1ReadToken；apply(ctx) 快照捕获；client.js/typert 契约零改动；三态+六项扩展冒烟全过）；副本双文件已同步（备份留档）
  ∟ DSH 事实已坐实：插件配置页真实存在（dsh-client-ui-settings-plugins）、Schema=schemastery z.object、preset=<DSH_HOME>/.agent-presets/<id>/agent.cordis.yml、settings 统一命名空间、"保存并重启"无整树 API（适配器+手动重启退化）
- ✅ **manager 插件**（pwsh-3 完成）· 统一 4 字段（workerApiUrl + workerUploadToken + d1ReadToken + d1WriteToken，3 secret role）→ settings 注册 sagitta-manager + 配置页卡片（secret 不回填/清除/保存并重启降级）+ SagittaManagerService（getApiConfig/getPublicStatus）；冒烟过
- ✅ **updater v2**（pwsh-4 完成）· 开机编排：git 更新（ff-only/dirty/非ff 分支）→ preset 同步（ownership marker 防覆盖用户编辑）→ **有 API 则自动 direct PUT Worker**（service.js 145-181 实证：manager apiConfig 配齐 workerApiUrl+workerUploadToken → 开机自动部署 + health check；wrangler fallback）→ 无则引导配置；smoke 4/4 过
  ∟ 🔴 **重启前修复清单（pwsh-16 实证 5 条 + pwsh-17 审查 31 项，涟漪待重启须先修）**：
    **链路缺口（pwsh-16 实证）**：
    ① service.js 前置门槛：仅当 manager 同时有 workerApiUrl+workerUploadToken 才调 deployWorker → **env-only 场景（无 manager 但有 env）到不了 env 兜底**（worker.js 的 env 兜底 113-115 行根本不可达）——需 service 前置检查加 env 兜底分支或降级穿透
    ② service 未把 manager 的 cfAccountId/cfScriptName 传给 deployWorker → 部署元数据断
    ③ worker.js scriptName 解析（显式 > wrangler 配置 name）不读 `CF_SCRIPT_NAME` env；wrangler.toml.example 里 name 是占位符 → 脚本名解析断
    ④ `.env` 缺 `SAGITTA_WORKER_API_URL`（worker 公网地址）→ updater env 部署目标缺失；workers.dev 子域不能由账户 ID 推断（需涟漪从 CF 面板取真实域名或提供）
    ⑤ worker 公网地址方案 A（涟漪从 Dashboard 取实际 worker 根地址）/ B（规则推断 `<script>.<account-subdomain>.workers.dev`，子域待确认）——涟漪选一个
    **审查 31 项摘要（pwsh-17）**：崩溃级 3（auto-advance schema 必填缺默认 / service.js 定时器回调无顶层捕获 / 启动日志未安全包装）；安全级 6（worker JWT 头旁路未验签、非 loopback http 仍发 Bearer、baseUrl 入日志、凭据写入无 scrub、错误体回显、install.ps1 dry-run URL 泄漏）；逻辑级 8（占位脚本名可能部署错 worker、consolidate 静默丢弃非法 item、supersedes 悬空、ack 并发丢更新、保存无事务、JSON 直写截断、preset 三分写混合、路径假设）；契约级 9（/mem 认证协议不一致、health 只报 auth_token、updater gate 与 resolver 不同源、manager CF 元数据未传、.env.example 不覆盖、workerUrl 兜底混乱等）；小瑕疵 5（硬编码 DSH 路径、死代码、字节数判断、路由未解码、AbortSignal 未移除）
  ∟ ✅ **修复完成（pwsh-18，codex，commit `67e6f51` push）**：崩溃级 3（auto-advance schema optional / timer 顶层 try-catch+safeLog）+ 链路缺口 ①②③（updater resolveWorkerConfig 统一：manager 优先 env 兜底 SAGITTA_WORKER_API_URL/CLOUDFLARE_API_TOKEN/CF_ACCOUNT_ID/CF_SCRIPT_NAME；占位符脚本名拒绝；health auth_mode 兼容）+ 安全级 2（memory URL 校验：userinfo/fragment/query 拒绝、非 loopback http 强制 https）；验证：6 文件 node --check 过 / updater smoke 5/5 / env-only·占位符·health·URL smoke 全过；**副本已同步（含一次同步路径失误→lib/ 误建顶层 6 文件已删、lib/ 正确重同步、全量复核 auto-advance/updater/memory 全一致）**\n  ∟ ✅ **Access 凭据实测确认（涟漪主张，2026-08-29）**：`CF_ACCESS_CLIENT_ID/SECRET`（Access 双 key）= **D1 读取凭据**（Access 语义，发 `CF-Access-Client-Id/Secret` 双 header）。实测：双 header → HTTP 200 + `ok=true items=1` 真实数据 ✓；错误 Bearer → 302 → `xjf16789.cloudflareaccess.com` Access 登录页 + `Www-Authenticate: Cloudflare-Access` ✓（网关拒绝）；无凭据 → **200 但 body=HTML 登录页**（非数据——Status 200≠数据响应，我之前误判可绕过，涟漪质疑纠正）→ **worker 由 Cloudflare Access 网关真实保护，安全确认**。配置落盘：`cordis.patch.yml` memory 块注入 accessClientId/accessClientSecret（程序化从 .env）、manager 块四字段（workerApiUrl/cfAccountId/cfScriptName/workerUploadToken）+ d1Read/d1Write 留空（Bearer 语义 ≠ Access 语义，正确）；两处修改均带 .bak 备份
- ✅ **安装脚本+preset 迁移**（pwsh-5 完成）· install 七件套（install/set-default-preset/sync-preset/deploy-worker/install-dsh/install-profile-deps/verify-install）+ presets/sagitta（preset.yml 裁剪 ✓ + agent.cordis.yml 模板化 ✓）+ worker 示例占位；幂等/备份/dry-run/跨盘 file: 实测过
- ✅ **memory+auto-advance 迁移**（pwsh-6 完成）· memory v1.2.0 接 manager（getApiConfig → workerApiUrl/d1Read/d1Write 读写 Bearer 分流；manager 缺失降级 fallback；未配置可见错误）+ tools.js/tool 契约 100% 不变 + manager-smoke 三态 PASS；auto-advance v0.1.7 原样入仓（SHA 一致）
- ✅ **模板展开修复**（pwsh-7/10 完成）· 五变量契约 `<SAGITTA_PROJECT_ROOT>/<SAGITTA_AGENT_DIR>/<USERPROFILE>/<DSH_HOME>/<SAGITTA_TASKS_FILE>` → sync-preset.ps1（PS）+ updater preset.js（Node）双侧 lockstep；SHA 在展开后计算；未知变量保留+警告；`<SAGITTA_TASKS_FILE>` 默认=`D:\workspace\sagitta-experience\TASKS.md`（拍板⑤前活事实源，不拖进仓库，防 updater pull 冲突）；Node 5/5 + PS smoke 全过 → commit `99899e9` 已 push
- ✅ **worker 参考迁入**（pwsh-8 完成）· worker.js + schema.sql + migrations/migrate-v12-to-v13.sql 原样入仓（SHA 与源一致）+ worker/README.md 新建；与 deploy-worker.ps1 衔接确认
- ✅ **悬浮窗补"待处理需求"区块** v0.1.7 · 08-29 完成（§2 checkbox 置顶显示，副本已同步，待重启生效）
- ✅ **建仓 + 首发推送**（08-29 完成）· 涟漪已把旧仓库 rename 为 PureDimension/sagitta-agent（远端原有 sagitta-memory 历史 a04b5c5）→ 本地以 `merge -s ours --allow-unrelated-histories` 继承该历史为祖先 → 合并 commit `00eeeed` → SSH push 成功（a04b5c5..00eeeed main->main）；远端 HEAD 与本地一致、四插件目录全在
  ∟ 初始 commit `99a8ef6`（60 文件 / 9089 行；四插件 bundle.patch 声明与文件 100% 一致；安全扫描 CLEAN）
  ∟ origin = git@github.com:PureDimension/sagitta-agent.git（SSH，已 set-url 并 tracked）
  ∟ **P0 验收清单**：①无 DSH 机器脚本能拉 DSH（install-dsh.ps1 逻辑；真机需目标机）；②有 DSH 时不覆盖已有 profile 依赖/只幂等追加四包（✅ 真机 install 已验）；③node_modules 四 file: link 可解析（✅ 真机已验）；④`dsh --profile web --dump-config` 见四插件+preset default=sagitta（✅ **08-29 真机 PASS**——dump-config 是只读 CLI 不依赖持久 web，未重启也能验）；⑤settings 页出现 Sagitta Manager card（**涟漪 14:38 已重启 → 卡片应已可见**，涟漪确认）；⑥改 manager settings 后 getApiConfig 新快照生效（重启后记忆/task 已用新快照；涟漪确认）；⑦updater 分支测试（注入式已冒烟 4/4；**真机证据**：14:38 重启时本地 99a8ef6 vs 远端 a04b5c5（rename 旧仓历史）无共同祖先 → updater 开机 ff-only 失败→按契约安全跳过（non-ff 分支真机触发过、不阻塞启动）；16:04 我 merge -s ours 建立共同点后连推，当前本地=远端=e156032，下次重启将正常 ff 对齐）；⑧preset 更新不被静默覆盖（✅ 语义比较冒烟过）；⑨preset.yml 只含 name/description/order（✅ 已核）
  ∟ **重启已确认**：web 进程 14:38 启动（晚于全部 08:xx 修复）→ 悬浮窗需求区 v0.1.7 + updater v2 + manager + memory v1.2 + 五变量 preset 已生效；tasksPath 已指向 experience（✅）

### 1B 企业项目 → ReachFlow Windows 端部署验证（🟢 P2 支线）

- ✅ **P0 干净卸载实现完成（08-30，codex）** · `cleanup.rs` 592 行（进程停止 + NCrypt 删 TPM AK + 目录健壮清理 + 审计日志 + 9 单测）+ main.rs 注册 Velopack 1.2.0 `on_before_uninstall_fast_callback`（catch_unwind）+ Cargo.toml ToolHelp feature；**cargo build release/debug ✅、test 9/9 ✅**；修正两处方案错误（PROCESS_QUERY_LIMITED_INFORMATION / NCryptFreeObject 类型）；⚠️ 真实卸载 QA 未跑（破坏性验收待做）、源码目录非 git 无法 commit（待涟漪决定回仓）
- ✅ **P0 干净卸载方案完成（08-30，codex）** · `exp/reachflow-p0-clean-uninstall-plan.md`：Velopack 1.2.0 官方钩子 + NCrypt TPM AK + CustomerOutreach/%TEMP% 清理；per-user 免管理员；失败独立降级；验收+6 场景 QA
- ✅ **安装产品化拍板（08-30 涟漪）** · **P0 干净卸载 = 做**；P1 安装目录可选 = 缓（最终收敛为 Windows 风格安装器）；P2 统一安装向导 = 缓（待我出具体方案再议）；**可全程 codex 支线自主推进**
- 📋 **安装包放行方案（MOTW/80280084）** · 四选项已列；自签签名工具链已就绪（`exp/code-sign-self-signed/`，codex 冒烟闭环过）
  ∟ **待涟漪**：生成新激活码 → 下载 bootstrap → sign → 双击验证（唯一硬阻塞）
- ✅ **安装包错误排查（0x80280084）** · 结案 08-29

### 1C 记忆管理（🟠 P1 主线子项）

- 🔄 **记忆自动召回（涟漪 08-30 指示推进）** · 目标：记忆存储后无需显式调用也能进入上下文。方案：①preset 开场指令强化（明确四流 recall checklist）；②插件级启动注入（memory 插件 apply() 时异步 recall 关键条目 → systemPrompt 注入，失败静默降级）；③任务相关自动检索（做 task 前 recall 相关 domain）。**由我推进**
- ✅ **worker 部署 /task 路由（08-30）** · CLOUDFLARE_API_TOKEN 实测有效 → multipart 部署（commit 6c1aaab）+ tasks 表自举 → `/task` 200、`/mem` 回归 200
- ✅ **recall query 修复** · 根因 tools.js:374 `stream: undefined` → 条件展开；三用例冒烟过；副本已同步
- ✅ **recall 20s 超时根因修复（08-30）** · 根因链：Node 直连 workers.dev 被墙（必须走 clash 127.0.0.1:7897）→ patch `memory.proxy` 被 install-profile-deps 清空为 `''` → resolveConfig 落 `direct` → 每次 memory_* 调用 20s 超时；修复：本机 patch 恢复 `proxy: 'http://127.0.0.1:7897'`（备份 `.bak.20260830114446`）+ 仓库脚本 merge 语义修复（commit `ab7b350` push）；**待重启生效**
- ⏳ **auto-advance API 客户端隐患** ✅ **已解决（08-30）** · readTasksFromApi 改走 @sagitta/memory http.js CONNECT 隧道（动态 import）+ Access 双 key 认证（manager 扩展 accessClientId/Secret）；taskApiTimeoutMs 默认 3000；实测隧道读 /task 成功（3 项待处理）；**待重启生效**
- ⏳ **记忆读写走 manager API** · 归属 sagitta-agent 主线（1A）

### 1D Sagitta 插件日常维护（⚪ P3 日常 · 无待办即已完成）

- 🔄 **待重启生效项（重启前 = 进行中，重启后应全部生效）**：
  ① memory proxy 7897 ② http.js 传输层重试 ③ auto-advance 悬浮窗格式（saa-status-row）④ task 工具 5 个 ⑤ auto-advance 走代理读云端 /task ⑥ manager Access 字段 ⑦ auto-advance taskApiTimeoutMs=3000 ⑧ preset 开场四流 recall + codex 强调 + 宏观控制助手定位 ⑨ **sagitta-codex 插件 presentCall 对象化修复（e090e16，历史加载失败根因）+ 黑框修复（2ffc76c，直接 spawn codex.exe）**——⑨ 已 codex 审查通过，重启后 session-4b10f182 历史恢复
- ✅ **历史加载失败事故修复（08-30 晚，①号任务）** · 根因：codex-dispatch presentCall 返回字符串 vs DSH schema 要求 view={card:...} 对象 → 含 codex_dispatch/status 调用的会话历史加载失败（session-4b10f182 events[24945]/[33838] view.view invalid_type）；修复：presentCall 对象化（e090e16）+ 审查通过（重启即恢复，数据无损，15 条 user/message 全在磁盘）；**派生修复：黑框（2ffc76c，Windows 直接 spawn codex.exe 跳过 codex.js 双层 spawn）**
- ✅ **task 云端闭环（08-30）** · worker /task 部署（8c7d724 前）→ task 工具（commit 8c7d724，7/7 冒烟）→ TASKS.md→D1 迁移（11 条，含 §2 checkbox 3 条）→ auto-advance 隧道+认证（commit 43c2386）→ 悬浮窗重启后显示云端任务
- ✅ **四插件状态巡检（08-30）** · verify-install 全绿（manager/memory/auto-advance/updater + preset + profile）；运行副本 vs 仓库源码 hash 全一致
- ✅ **updater 自动部署链路修复（08-30）** · multipart PUT（bindings 保留）+ tasks 表自举；⚠️ 已知限制：部署后 health check 走 Node 直连 workers.dev 被墙 → 会标记 degraded（部署本身成功），待统一走代理
- ✅ **patch 配置健康（08-30）** · memory.proxy=7897 ✓ access 双 key ✓ manager 六字段+Access 双 key ✓ tasksPath=experience ✓ statePath 现值保留 ✓
- ✅ **重启生效确认（08-30 12:19）** · web 重启完成；开场四流 recall 全通（proxy 修复生效）、http.js 重试在跑、悬浮窗格式修复生效、worker 健康 1.3.0

### 1E 科研项目 · 扩散模型少步采样推理加速对齐（🟠 P1 主线 · 涟漪 08-30 指派我做主要负责人）

- 🔄 **E1 四方法小规模复现（codex 执行中）** · FLUX 20 步 COCO：fit 校正 map（32 校准+32 heldout 门控）→ native/fora/taylor/corrected 各 50-100 张对比（单卡 cuda:1，避开 lmy）
- ✅ **方法分析完成（08-30，codex）** · `REPORT_方法分析.md`：bind_patches 四钩子机制、Taylor N2/O2 偶数步缓存模式、六单元 152 maps/步、PairStats 配对+门控、TC-Pade 适配器；**5 个可独立实验**（E1 复现 / E2 ToCa 叠加预研 / E3 corrected 延迟归因 / E4 map 通用性 / E5 单元收益归因）；执行注意：fit 内存峰值 20 步 77GB、显存单卡 ~47GB、磁盘 95%
- ✅ **FLUX 环境搭建完成 /data3/xdk（08-30，codex）** · `/data3/xdk/flux-formal-protocol-20260830/` 全新搭建（不复用旧代码）：code/（2 py + coco 索引 + DrawBench200 复制）+ envs/dit 链接 lmy conda + models（FLUX.1-dev 链接 + T5/CLIP 项目内链接）+ flux-src 链接 lmy TaylorSeer-FLUX（含 ideas）+ vendor/TC_Pade + env.sh；验收：imports 全过、--help 正常、**native + tcpade smoke 均出图**
- ✅ **对齐 lmy 进展（08-30 完成）** · 三份 codex 报告齐（REPORT_进度综述 / REPORT_服务器探查 / REPORT_记忆自动召回方案）+ 我的一手探查（DATA_速查）→ 已汇报涟漪
- ✅ **已摸清主线（08-30）** · 基础=EOC（MM2025）→ TCC/TCC2D + acceleration 校正 → FORA N2 raw 6.87 → 组合 **4.39**（8-21）→ **Phase3 A4 attn+mlp 3.30**（8-27）→ **multiseed 3.32 vs 3.49**（8-28）→ DiT-512 4.89（8-29）→ FLUX 迁移中（8-30 晚 lmy 跑 50K COCO 采样 + drawbench 结果产出中）
- 📋 **待办** · E1 结果评估 → E2/E3/E5（probe 内改动交 codex）→ 实验监控（定期同步 164）→ 本地/macmini 验证台 → 记忆召回 P0+P1（重启后）

---

## §2 汇报箱（涟漪）

### ⏳ 需涟漪确认/行动
- [ ] **重启 dsh web** · 本轮全部生效：①历史加载修复（session-4b10f182 恢复）②黑框修复 ③悬浮窗作用会话名+busy 提示 ④task_confirm/task_round_close/async_* 工具 ⑤自主推进=任务驱动（云端清单+质询确认）⑥async-work 插件 ⑦悬浮窗显示云端任务（新 schema）；**代码/Worker/副本全部就绪，重启即验收**
- [x] **FLUX 环境验收 ✅ 08-30** · /data3/xdk/flux-formal-protocol-20260830 验收通过（imports + --help + native/tcpade smoke 出图）
- [ ] **生成新激活码** → ReachFlow 自签验证（独立支线硬阻塞）
- [ ] 复盘：安装产品化三决策
- [ ] **记忆自动召回 P0+P1**（方案已定：L0' 开场工具化 + L1 启动注入；1.5 天）
- [x] **task-enforcement-p1 五阶段实施 ✅ 08-30**（tsk-20260830-0d1bed 已走新闭环 confirm done）· 阶段1 Worker（f75f3f8）+ 阶段2 memory（8d8afa1）+ 阶段3 auto-advance（d937cc2）+ 阶段4 async-work（0cc7676）+ 阶段5 协议（b0fd3be）+ 作用会话名（8d39a77）；Worker 已部署（D1 migration 自动执行），线上 10/10 验证，副本/preset 全同步，verify-install 全绿
- [x] **部署 worker /task 路由（任务 API 上线）✅ 08-30 完成** · CLOUDFLARE_API_TOKEN 实测有效（08-29 误判 401）→ 修复 deploy-worker.ps1/updater 为 multipart PUT（part 名=文件名 + application/javascript+module + metadata.main_module，官方契约）+ worker.js tasks 表自举 → 部署成功（sha 81f9687）→ `/task` 200（自举建表）、`/mem` 回归 200、bindings 保留（AUTH_TOKEN+DB）
- [x] **http.js 隧道重试增强 ✅ 08-30 实现** · GET/HEAD 传输错误（HttpNetworkError/HttpTimeoutError）自动重试 2 次（300/800ms 退避）；HTTP 状态错误与写操作不重试；9/9 单测过；副本已同步，**待重启生效**
- [x] **重启 dsh web ✅ 08-29 完成**（14:38）· v0.1.7 悬浮窗需求区 + updater v2 + manager 配置页 + memory v1.2 生效；tasksPath 指向 experience
- [x] **建仓 sagitta-agent ✅ 08-29** · rename 旧仓 + merge -s ours 继承历史 → `00eeeed` push 成功；四插件目录全在
- [x] **拍板①-⑥ 定稿 ✅ 08-29**（commit `4c6d978`）· 详见 §1/§3

### ⚪ 非阻塞
- 学校 VPN/Tailscale 保持现状

---

## §3 Sagitta 自主推进改动日志（回滚点）

| 时间 | 修改对象 | 内容 | 回滚点 | 状态 |
|---|---|---|---|---|
| 08-29 | @sagitta/auto-advance v0.1.6 | 前端：悬浮球/面板同锚点、按项目分组、状态图标收口、美化 | 旧实现=双独立位置 | ✅ 待重启生效 |
| 08-29 | @sagitta/auto-advance v0.1.5 | 停止协议 includes 修复 | 旧=整条精确等于 | ✅ 待重启生效 |
| 08-29 | memory-plugin tools.js | recall query 修复（stream 条件展开） | 旧=恒带 stream | ✅ 待重启生效 |
| 08-29 | 插件副本同步 | profile node_modules 副本已与源码对齐 | 覆盖前已备份 | ✅ 完成 |
| 08-29 | TASKS.md v2 | 主线切换 sagitta-agent；§1-§4 新结构 | git 可回滚 | ✅ 完成 |
| 08-29 | @sagitta/auto-advance v0.1.7 | 悬浮窗"🔔 待处理需求"区块：readTasks 解析 §2 checkbox → pendingRequests；面板置顶 □ 待办列表；排除重复分组；typert schema 同步；副本已同步 | 旧实现=v0.1.6 无需求区 | ✅ 待重启生效 |
| 08-29 | sagitta-agent 骨架 | D:\workspace\sagitta-agent\ git init main + 目录树（plugins 四件套/presets/worker/scripts/docs/tests） | 目录可删重建 | ✅ 完成 |
| 08-29 | 设计文档 | exp/sagitta-agent-design.md（666行）：四插件树、manager settings 注册、updater v2 编排、install 幂等、preset 迁移、P0/P1/P2、拍板清单 | git 可回滚 | ✅ 完成 |
| 08-29 | sagitta-agent 仓库上线 | 涟漪实为 rename 旧仓（sagitta-memory → sagitta-agent，旧 URL 同 HEAD 证实）；本地 merge -s ours --allow-unrelated-histories 继承旧历史 → 00eeeed → SSH push a04b5c5..00eeeed 成功；远端=本地一致、四插件目录全在；origin=git@github.com:PureDimension/sagitta-agent.git | 保留旧历史为祖先，非破坏 | ✅ 完成 |
| 08-29 | 真机安装（install-profile-deps 落地） | profile web 四依赖：@sagitta/{manager,memory-plugin,updater,auto-advance} 全部切换 file:D:/workspace/sagitta-agent/plugins/*（原指向 sagitta-experience）；cordis.patch.yml default=sagitta + 四挂载；node_modules 四目录；pnpm install 成功 | package.json.bak.20260829082033 + cordis.patch.yml.bak.20260829082033 | ✅ 完成 |
| 08-29 | 副本全对齐 | profile 副本四插件 vs 仓库源码逐文件 hash：updater 7/7 OK、memory 6/6 OK、manager 4/4 OK（含模板展开版 preset.js / manager 接入版 memory） | 覆盖前已备份 | ✅ 完成 |
| 08-29 | 真机 preset 升级（sync-preset 落地） | 本机 `C:\Users\cyan\.dsh\.agent-presets\sagitta\` 由旧版（含 sagitta-experience 路径/无 marker）升级为仓库展开版（SAGITTA_PROJECT_ROOT→D:\workspace\sagitta-agent、DSH_HOME/USERPROFILE 真实值）+ `.sagitta-managed.json` ownership marker 写入（source/target hash 一致） | 替换前 .bak 已留（sync-preset 自带备份） | ✅ 完成 |
| 08-29 | 本机 patch tasksPath 断链修复 | install-profile-deps.ps1 曾把 tasksPath 硬写为 `D:\workspace\sagitta-agent\TASKS.md`（仓库无此文件）→ 本机 cordis.patch.yml 单行改回 `D:\workspace\sagitta-experience\TASKS.md`（拍板⑤前事实源仍在 experience）；备份已留 | cordis.patch.yml.bak.20260829083633 | ✅ 完成 |
| 08-29 | 仓库侧断链修复 | pwsh-9：install-profile-deps.ps1 tasksPath 默认值逻辑（-TasksPath 参数 > patch 现值 > experience 过渡默认；statePath 移 profile 内防 updater 冲突）；pwsh-10：模板第五变量 `<SAGITTA_TASKS_FILE>`（默认=experience\TASKS.md；sync-preset.ps1 / updater preset.js 双侧契约 lockstep；Node 5/5 + PS smoke 过）→ commit `99899e9` push 成功 | git 可回滚 | ✅ 完成 |
| 08-29 | 真机 preset 五变量重刷 | `~/.agent-presets/sagitta/agent.cordis.yml` 重跑 sync-preset（五变量版）：persona 读 `D:\workspace\sagitta-experience\TASKS.md`（真实活文件）→ 验证 PASS 三连（指向 experience/无仓库内断链/无未展开变量）；替换前 .bak 已留 | .bak 已留 | ✅ 完成 |
| 08-29 | updater 副本同步 | profile node_modules @sagitta/updater/lib/preset.js 四变量旧版 → 五变量新版（备份+覆盖，hash 一致） | .bak 已留 | ✅ 完成 |
| 08-29 | P1 task API 草案入库 | docs/task-api-p1.md（D1 tasks 表 + /task REST 路由 + read/write Bearer 分流复用 manager apiConfig + C1-C2 退场时序）→ commit `e156032` push ✅ | git 可回滚 | ✅ 完成 |
| 08-29 | 重启确认 + statePath 核查 | web 进程 14:38 启动（晚于全部 08:xx 修复）→ 四插件新版本 + 五变量 preset + 悬浮窗需求区已生效、tasksPath 指向 experience ✓；plugin state 文件各处无（auto-advance 状态变化时才落盘，正常）；patch statePath 仍指仓库内（语义瑕疵，被 gitignore 第 5 行兜住 → 不 dirty 工作树 → 不影响 updater pull；等拍板④⑤后统一调） | 无改动（只核查） | ✅ 核查完 |
| 08-29 | P1 实现入仓 | commit `af668f5`（+618/−14）：worker.js /task 路由全套（读写 Bearer 分流复用 manager apiConfig，/mem 兼容）+ schema.sql tasks 表+三索引 + worker/test/smoke.mjs + auto-advance API 模式（显式 > manager > 文件 fallback，client/typert 零改动）；副本同步双文件 | git 可回滚 | ✅ 完成 |
| 08-29 | P1 端到端验证 | pwsh-13：worker fetch → 真 HTTP → AutoAdvanceService 全链：GET /task?checkbox=1&status=open 真实发、read token 正确、pendingRequests 映射、只读不触发写路由、503 回落文件 fallback；回归全绿（worker 1/1、updater 5/5、node --check、deploy-worker DryRun 衔接） | 无改动（只验证） | ✅ 完成 |
| 08-29 | 拍板②落地 | manager 新增非 secret cfAccountId/cfScriptName（schema+卡片+getApiConfig）+ deploy-worker.ps1 -AccountId/-ScriptName（显式 > env > reference，token 仍读 CLOUDFLARE_API_TOKEN）+ README；smoke 过、不碰真机 | git 可回滚 | ✅ 完成 |
| 08-29 | 拍板⑥落地（改名） | @sagitta/memory-plugin → @sagitta/memory：package.json/patch/lib 注释/README/UA 全改名 + install-profile-deps/verify-install/updater preset.js 同步；真机 profile package.json 两处 + pnpm 重建链接（+1−1）+ manager/updater 副本同步；verify-install 两轮全绿 | 备份+git 可回滚 | ✅ 完成 |
| 08-29 | 本轮 commit 合集 | `4c6d978`（19 文件 +86/−43）push ✅ 远端=本地 | git 可回滚 | ✅ 完成 |
| 08-30 | memory proxy 修复（recall 20s 超时） | 根因：Node 直连 workers.dev 被墙（必须走 clash 7897）+ install-profile-deps 把 patch `memory.proxy` 清空为 `''` → resolveConfig 落 direct → 每请求 20s 超时；修复：本机 patch `proxy: 'http://127.0.0.1:7897'`（备份 `.bak.20260830114446`）+ 仓库脚本 Upsert-PatchEntries 改字段级 merge（保留手工字段）+ memory.proxy/workerApiUrl/statePath 现值优先 + 默认 7897 → commit `ab7b350` push ✅；验证：repro 三场景 + 四工具端点全通（health/list/search/getEntry/remember/consolidate/verify）；**待重启生效** | patch 备份 + git 可回滚 | ✅ 完成 |
| 08-30 | 任务系统核查 | worker `/task` 404「未知路径」（线上未部署 P1 路由，仓库已有 af668f5）；auto-advance 404 快速回落 TASKS.md 文件源（taskFallback=true）功能可用；隐患：API 客户端用 Node fetch 不走代理，部署后直连被墙会 10s+ 拖慢 | 无改动（只核查） | ✅ 核查完 |
| 08-30 | **worker 部署上线（任务 API）** | CLOUDFLARE_API_TOKEN 实测有效（08-29 误判 401）→ 修 deploy-worker.ps1/updater 为 multipart PUT（part 名=文件名、content-type=application/javascript+module、metadata.main_module 引用同 part 名——CF 官方契约；Blob 缺 filename 会 10021，必须用 File）+ worker.js tasks 表自举（ensureTasksSchema：模块级 promise 缓存 + db.batch 幂等 DDL，免 D1 API 权限）→ 部署成功（sha 81f9687）→ `/task` 200（自举建表）/`/mem` 回归 200/bindings 保留（AUTH_TOKEN+DB）；commit `6c1aaab` push | 线上 worker 备份 repro-recall/worker-backup-20260830/worker-live.js（49.7KB） | ✅ 完成 |
| 08-30 | **http.js 传输层重试（网络稳定化）** | GET/HEAD 网络类错误（HttpNetworkError/HttpTimeoutError）自动重试 2 次（300/800ms 退避）；HTTP 状态错误（响应已到达）与写操作（POST/PATCH/DELETE 幂等风险）不重试；signal 中止立即放弃；9/9 单测过；副本已同步（备份 .bak.20260830121024）；commit `e154aec`（随 preset 批次）；**待重启生效** | 副本 .bak 已留 + git 可回滚 | ✅ 完成 |
| 08-30 | auto-advance 悬浮窗状态栏格式修复 | row() 生成的 div 缺 `saa-status-row` class → 状态栏四行（模式/Idle/上次注入/条件）无样式裸奔；补 class；副本已同步；commit `e154aec`；**待重启生效** | git 可回滚 | ✅ 完成 |
| 08-30 | preset 开场记忆召回强化（L0+L2） | 开场三件事 checklist：①读 TASKS.md ②四流 memory_recall（ripple→sagitta→personal-projects→company-projects 每流 size=10，失败重试一次）③扫描 §2 待办；任务前定向检索（recall 相关 domain）；L1 插件级启动注入记 1C 推进中；真机 preset 已 sync（带备份）；commit `e154aec` | sync-preset 自带 .bak | ✅ 完成 |
| 08-30 | TASKS.md v3 分级管理 | 分级：🔴 P0 阻塞 / 🟠 P1 主线 / 🟢 P2 支线 / ⚪ P3 日常（无待办即完成）；§1 新增 1D 插件日常维护项目；§2 汇报箱只放未完成行动项（旧完成项勾掉压缩）；维护纪律：任务完成立即勾掉 §2 checkbox（auto-advance 只显示 [ ] 项） | git 可回滚 | ✅ 完成 |
| 08-29 | 凭据定位核查 | 涟漪指示\"env 里有\"→ 排查 env/注册表/wrangler 缓存：**找到 `D:\workspace\sagitta-experience\.env`**（键仅名：CF_ACCESS_CLIENT_ID / CF_ACCESS_CLIENT_SECRET / DSH_MEMORY_PROXY——D1 Access 双 key + 代理地址=workerApiUrl 答案，与拍板①一致）；**worker 上传 token（CF API token）不在本机任何位置** → 需涟漪面板生成/提供后才能执行 direct PUT 部署 ⚠️ **08-30 修正**：当时漏查 `.env` 的 `CLOUDFLARE_API_TOKEN`——实测有效（列 scripts 200 + 部署成功），"token 不在本机"结论错误 | 只排查未动文件（值未读未入库） | ✅ 核查完 |
| 08-30 | **历史加载失败事故修复（①号）** | session-4b10f182（升级 auto-advance 会话）重启后"历史加载失败"：zod events[24945]/[33838].view.view invalid_type。根因：sagitta-codex 插件 codex_dispatch/codex_status 的 presentCall 返回**字符串**，DSH toolEventViewSchema 要求 view 对象 {card:string}（z.looseObject）。host 重启后对历史事件动态计算 view → 字符串 → 整个 history 响应校验失败。修复：presentCall 对象化（commit `e090e16`）+ codex 审查通过（4 项非阻断硬化建议）+ 副本同步；**磁盘数据无损**（15 条 user/message 全在，dump 留档 session-4b10f182-dump.txt），重启即恢复 | git 可回滚 | ✅ 待重启生效 |
| 08-30 | **codex 黑框修复（③号）** | 根因：插件 spawn node codex.js → codex.js 内部再 spawn 原生二进制且 stdio:inherit → Windows 为第二层控制台程序新建窗口（黑框弹窗）。修复：resolveCodexLaunch 直接定位 vendor codex.exe 原生二进制 + windowsHide:true + stdio:ignore 跳过包装层；实测 --version exit 0 无窗口；commit `2ffc76c`；副本已同步 | git 可回滚 | ✅ 待重启生效 |
| 08-30 | **task-enforcement-p1 v2 定稿（④）** | 审查（codex，结论=需大改）→ v2 整合六契约：§10 定稿决策表 / §11 数据模型（blocked_reason+pending_status+task_events+可重入 D1 migration）/ §12 API（confirm 409 竞态+round-close 幂等+统一错误）/ §13 工具契约（task_confirm/task_round_close/async 系列）/ §14 验收清单 A-D；commit `b722d45`（codex apply_patch 因 patch 格式 bug 连续失败 2 次，Sagitta 手动落地，14 章与意图一致） | git 可回滚 | ✅ 完成 |
| 08-30 | **task-enforcement 阶段 1（Worker）** | D1 migration（PRAGMA 逐列可空 ALTER）+ pending 状态机不变量 + create 拒绝终态 + PATCH 白名单/409 + confirm（accept/reopen 条件更新幂等）+ round-close（round_id 唯一幂等+事件审计）+ task_events 表 + serializeTask 投影扩展 + 分页 total/page/size；smoke 4/4 全绿（codex `8b706c57` 实施）；commit `f75f3f8`；**遗留：线上 D1 migration/backfill 未执行、legacy blocked 缺 reason 需补数** | git 可回滚 | ✅ 完成 |
| 08-30 | **task-enforcement 阶段 2（memory 工具）** | codex `c1234e4b` 实施：TASK_FIELDS/pickTask 扩展 + task_update 白名单 + task_confirm/task_round_close 新工具 + 认证统一（Access 双 key 进 managerConfig + 非 loopback 禁 direct）；commit `8d8afa1`；副本已同步（防中途重启不匹配已回滚旧版，最终统一同步） | git 可回滚 | ✅ 完成 |
| 08-30 | **task-enforcement 阶段 3（auto-advance）** | codex `28a5f469` 实施：snapshot.js 严格快照（runnable/confirmation/waiting 集合+分页校验）+ onTimer 异步化（cloud_error 退避不注入/竞态保护）+ getTasks UI-only file-stale + 认证对齐 + 有界工作 task_id 隔离 fail-closed + **②落地（悬浮窗显示当前作用会话+busy 排队提示）**；commit `d937cc2`；smoke PASS | git 可回滚 | ✅ 完成 |
| 08-30 | **task-enforcement 阶段 4（async-work）** | codex `d9aaaf1d` 实施：新建 @sagitta/async-work 通用注册表（register/listActive/get/complete/fail/cancel/reap + task_id 必填 + timeout 上下限 + 非 detached 受控生命周期）+ async_* 工具 + codex-dispatch 适配器化（task_id 传递、facade 兼容）；commit `0cc7676`；install/verify/preset 同步 | git 可回滚 | ✅ 完成 |
| 08-30 | **task-enforcement 阶段 5（协议接入）** | codex `82e25706` 实施：AUTONOMOUS_PROMPT 重写（清单限定+终态只能 task_confirm）+ 确认质询注入 + round-close.js 文本 JSON 兜底解析容错 + stopByProtocol 收紧 + install 移除 taskFallback；v0.1.8；commit `b0fd3be`；auto-advance 完整 smoke 缺 dsh-llm 环境依赖（真机验收项） | git 可回滚 | ✅ 完成 |
| 08-30 | **Worker 线上部署 + 端到端验证** | deploy-worker Direct PUT（bindings DB+AUTH_TOKEN 保留）→ D1 migration 自动执行（pending_status/blocked_reason/confirmation_id/last_progress/last_next/分页全部上线）→ 线上 10/10 验证：create 拒绝终态✓ PATCH✓ round-close→pending_done✓ 幂等✓ confirm accept→done✓ reopen✓ blocked_reason 必填✓ stale 409✓；测试任务已清理 | 线上 worker 备份 repro-recall/worker-backup-20260830/ | ✅ 完成 |
| 08-30 | **副本全量同步 + 安装** | install-profile-deps（async-work 加入 profile package.json+cordis.patch.yml，pnpm +2 包）+ auto-advance v0.1.8/memory/snapshot/round-close/task-contract 全部副本 SAME + sync-preset 真机更新 + verify-install 全绿（5 插件+preset） | 各 .bak 已留 | ✅ 待重启生效 |
| 08-30 | **自主推进模式绑定拍板（②号）** | 涟漪确认 **per-session 独立开关**（现状正确）：每个对话独立模式状态，悬浮球操作当前激活会话；"只针对最先绑定对话"=切换对话后各自独立+UI 未显示作用会话。落地项：悬浮窗显示当前作用会话 + "自主推进时无法输入"根因=DSH composer busyEnter=queue（agent busy 输入进内存 queue 不落盘，重启丢失），缓解=注入后尽快 idle+UI busy 提示 | 记忆 e7ccc0c8 | ✅ 拍板 |
| 08-31 | **async-work 服务未加载修复** | 重启后 codex_dispatch 报 ASYNC_WORK_UNAVAILABLE。根因（subagent 实证，_diag2/repro-ctx.mjs）：①cordis 4.0.1 属性访问 ctx["svc"] 必须 inject 声明（index.js:675 "cannot get property without inject"）——codex-dispatch/auto-advance 漏声明 sagitta-async-work；②asyncWorkFrom 把属性访问和 ctx.get 兜底放同一 try，抛错跳 catch 兜底永不可达。修复：inject 补声明+async-work 去双注册（633b900）+ asyncWorkFrom 加固（b22d387）+ smoke mock 修复；副本已同步，重启生效 | git 可回滚 | ✅ 完成 |
| 08-31 | **legacy done_at 空串兼容** | 重启后悬浮窗 file-stale：task-api-unavailable "任务 tsk-20260830-57fb14 的 done_at 非法"。根因：旧 schema done_at 默认 ''（空串），snapshot.js 严格校验要求 null。修复：worker serializeTask 归一化（''→null）+ smoke 断言同步（a367add）→ 已部署线上（验证 0 残留 + 严格校验 PASS runnable 8/terminal 8） | git 可回滚 | ✅ 完成 |
| 08-31 | **output.render 契约修复（codex/async-work）** | codex_dispatch 报 "output.render failed: userRender is not a function"。根因：DSH defineTool 契约要求 output: {schema, render, presentationMeta} 内嵌（dsh-tools index.js:854-856 只包装 options.output.render；顶层 render 被忽略）。阶段 4 生成的 codex_dispatch/codex_status/async_* 共 7 工具把 render/presentationMeta 放 output 兄弟顶层。修复：全部移入内嵌（8f9cea1），7 工具契约验证全 ✓；副本已同步，待重启 | git 可回滚 | ✅ 完成 |
| 08-31 | **任务认领制 task-ownership-p2（tsk-20260831-460498）** | 涟漪拍板实施：owner 对模型无感知 + 原子认领 + 租约自动回收（可写 Worker 侧）。设计稿 69944a8。阶段1 Worker（fd89eb2）：tasks 四列（owner_agent_id/claimed_at/claim_token/lease_seconds）+ claim/release 路由 + claim_state 投影（owner 永不下发/token 仅一次）+ 惰性回收（SQL 侧按行内 lease 判过期，进程退出自然回收）+ 终态自动释放 + PATCH 防绕过；已部署线上 7/7 验证。阶段2 memory（82a97ab）：task_claim/task_release 工具 + claim_state 投影 + token 掩码。阶段3 auto-advance（0c62e09）：runnable 过滤 claimed（最小改动，遵循涟漪简单化指导）；smoke 全绿，副本已同步，待重启 | git 可回滚 | ✅ 完成 |
| 08-31 | **README 特色与目标** | 项目介绍段（连续性/自主推进/强制力闭环/可审计 + 四插件/云端/任务 v2 特色 + 仓库布局）；commit 656053e | git 可回滚 | ✅ 完成 |
| 08-31 | **涟漪架构指导** | "简单化，复杂需求设计成模块不塞脏东西"；之后来清理调用栈（重构）；已记记忆 59e2e3c2；后续开发克制 | 记忆 | ✅ 记录 |

---

## §4 速查

- **DSH 插件机制**：cordis；package.json + cordis.patch.yml（- id）+ lib/*.js；配置文件页 = schemastery z.object Config + settings 服务
- **codex 档位**：codex-model-policy.md（luna 为主）；模板 `codex exec --skip-git-repo-check -s danger-full-access -m gpt-5.6-luna -c model_reasoning_effort="xhigh" "<task>"`（后台）
- **并发 ≤3**；主线阻塞推支线；多 subagent 同跑
- **会话开场（三件事）**：①读 TASKS.md ②四流 memory_recall（ripple→sagitta→personal-projects→company-projects，size=10，失败重试一次）③扫描 §2 待办；任务前 recall 相关 domain
- **记忆纪律**：密钥/明文永不入库；origin=ripple 仅涟漪实际输入
- **插件生效链路**：改源码 → 同步 profile node_modules 副本 → 重启 dsh web 才生效
- **网络事实**：本机 Node 直连 workers.dev 被墙；memory.proxy 必须显式 `http://127.0.0.1:7897`（空串=direct=20s 超时）；api.cloudflare.com 直连通（部署不用代理）
- **worker 部署**：multipart PUT（part 名=文件名 + application/javascript+module + metadata.main_module 同 part 名；Blob 需 File 带 filename）；bindings 读 worker/reference/deploy.json；AUTH_TOKEN 随机轮换；部署后 /task 自举建表
- **凭据**：`.env`（experience 目录）含 CF_ACCESS 双 key / DSH_MEMORY_PROXY / CF_ACCOUNT_ID / CF_SCRIPT_NAME / CLOUDFLARE_API_TOKEN（有效，可部署）