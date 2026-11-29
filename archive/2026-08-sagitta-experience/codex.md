# Sagitta 经验层 — codex 使用备忘（2026-08-24 精简版）

> Windows 本机 codex CLI 实测结论。相关交接：`D:\workspace\zhiyutech\ReachFlow-Windows-Handoff-2026-08-24.md`

## ⛔ 最高优先级原则（涟漪 2026-08-24 指示）
**对 codex 返回的结果永远以挑剔的眼光看**：codex 经常糊弄了事（报告"测试全绿"但实际不可用、编造验证结果）。必须：
1. 亲手独立验证（自己跑测试/构建/检查，不轻信 codex 的自报）
2. 发现任何问题 → 让 codex 修复，直到"涟漪一测不会测出问题"为止
3. 实锤案例（2026-08-24）：T1 Go 改造 codex 声称 "go test 全绿"，但本机 Go 工具链根本不存在——验证结果是幻觉；同日 T5 的 codex 诚实承认"Go 测试未执行（环境未安装 go）"，对比鲜明
4. 环境事实先行：派任务前先确认工具链存在（本机 Go 实际未安装，2026-08-24 已补装）

## ⛔ 生产可行性检查（涟漪 2026-08-25 追加）
**"测试能过"不等于"生产可用"**：快速方案容易忽略生产环境可行性。实锤案例：
- update_host TPM 版本检测用 `(Get-Tpm).SpecVersion`——**Get-Tpm 根本没有 SpecVersion 属性**（那是 CIM Win32_Tpm 的属性），检测永远失败，所有不带 tpmVersion 配置的生产安装都会激活失败；Sagitta 曾用"配置绕过"掩盖（测试能跑就交付），被涟漪指出后深挖根因修复（CIM + 兜底 + 可测解析函数）
- **把关要求**：每个修改交付前必须问：
  1. 生产环境（真实硬件/真实服务端/真实安装布局）下会不会挂？
  2. 这是修了根因还是绕过了问题（配置/测试特判掩盖）？
  3. 失败路径是 fail-closed 还是静默错误？
  4. 依赖的 API/属性/工具在目标环境真实存在吗？（如 Get-Tpm.SpecVersion 不存在）
- 验证优先级：真实环境复现 → 修复根因 → 生产形状验证（不带任何测试特判）

## ⛔ 通用性思维（涟漪 2026-08-25 追加）
**修改系统时不能只看眼前**：每次修改问——
1. 这是**特例 hack** 还是**通用解法**？（配置绕过 = 特例；统一检测函数 = 通用）
2. **换一个场景还有效吗**？（is_loopback_host 是通用函数，散落的特例判断会在新场景漏掉）
3. 未来扩展时会不会变成债务？
- 正面例子：`is_loopback_host` 统一函数（config/provisioning 复用）；`parse_tpm_version` 抽成可测纯函数
- 反面例子：`tpmVersion: "2.0"` 配置绕过（只解决本机）；`(Get-Tpm).SpecVersion` 想当然的 API 用法（换场景必挂）

## ⛔ 交叉审查（2026-08-25 实证有效，涟漪指示）
**交付前让 codex 做最后的自我审查**（盲审/第三方视角）——实证：盲审抓到 8 个真问题（构建 marker 失效→构建挂、build report 旧描述、401 nonce、verifier 属性校验、provisioning 私钥残留、builder HTTP Bearer、challenge canonical 不一致、consumed 集合丢失），其中构建级问题是我自己把关时漏掉的（只跑 cargo 测试没跑完整构建脚本）。
- **流程**：功能完成后 → 让 codex 以独立第三方视角静态审查（不给作者背景）→ 逐条甄别（真问题/误判）→ 真问题修复 → 复验
- 盲审也有误判（3 项），需甄别不能盲从；但"构建/脚本/产物一致性"这类最容易被测试覆盖错觉漏掉的，盲审价值最大

## ⛔ 验证方法论（涟漪 2026-08-24 追加）
- **单元测试测不出很多问题**：只写"独立验证"用处不大。真正的把关是**实际链路测试**（构建真实产物、mock 服务器端到端、真实跑脚本）
- 对每个 codex 任务必须追问：**"你是否已经尽到自己的努力，让所有不需要用户参与的事情都已经被验证了，确保肯定不出问题？"**
- 我的职责 = 管控 codex 任务质量 + 轻量级事情；**尽可能在用户之前把所有可以安全测试的事情部署给 codex 做完**（构建真实产物、端到端 mock 链路、真实环境验证），而不是把验证留给用户

## ⛔ 权限差异（涟漪 2026-08-24 追加，星伞计划相关）
- **Sagitta 的权限 > codex 的权限**：codex 在沙箱内执行，验证**设备硬件**（GPU、TPM、NPU 等）时可能误报"不可用/未就绪"，而 Sagitta（全权限会话）可以正常使用
- 实锤案例（2026-08-24）：codex 报"TPM 0x80090030 设备未准备好"，Sagitta 同一 provider 命令真实成功
- **处理**：硬件/设备类验证由 Sagitta 亲自跑（或指示 codex 用 Sagitta 提供的输出）；codex 报告硬件不可用时先怀疑环境差异
- 星伞计划（用户未来的项目）预期会调用 GPU，届时直接参考本条

## ⛔ DeepSeek 峰谷定价（2026-08-17 生效，涟漪告知）
- **高峰时段**（价格×2）：每日北京时间 **9:00-12:00、14:00-18:00**；其余（夜间、**周末、节假日全天**）= 空闲时段（半价）
- V4-Flash 输出价：高峰 **9 元/百万** → 空闲 **4.5 元**（输入缓存未命中 3→1.5，缓存命中 0.1→0.05）
- **运行策略**：重任务（codex 长任务/批量）**只排空闲时段**（晚上、周末、节假日）；白天高峰尽量少跑
- 用户白天在公司（高峰且屏幕可见），晚上/周末是低峰——正好匹配"白天干活、晚上跑我的重任务"的节奏

## ⛔ 成本实测修正（2026-08-25 凌晨，涟漪用量数据）
**"命中缓存便宜"是陷阱——量比单价更致命**。8-24 实际开销：上下文（输入）占 **87%**（缓存命中 66% + 未命中 21%），输出只占 13%：
- 根因：DSH 上下文窗口 100 万，每请求平均发 **40 万 token**（464 请求 × 40 万 = 1.87 亿命中 token）→ 命中缓存再便宜（0.05 元/百万）也扛不住量
- **修正策略**：① 上下文窗口降到 **64K-128K**（日常工作会话够用，成本降 ~5 倍）；② 保持会话连续但**减小前缀总量**；③ 高峰时段绝对不跑重任务（未命中 3 元/百万时尤其肉疼）
- 大上下文只在确需分析大文档时临时开大

## 4. DeepSeek 计费新规（2026-08-25 查证，涟漪关心成本）
- **8-17 峰谷定价**：高峰 9-12/14-18（北京）价×2；低谷=夜间+周末+节假日（半价）。V4-Flash：输出 9→4.5，输入未命中 3→1.5，命中 0.1→0.05（元/百万）
- **8-23 再调整**：**周末（周六/周日）全天不再分峰谷，统一按低谷价**（20:00 生效）→ 周末跑重任务 = 谷时价
- **V4 Flash 已 MIT 开源**（2026-08，284B/13B MoE）→ 第三方托管合法，价格战开启

## 5. DeepSeek 第三方渠道结论（2026-08-25 实测，详见 deepseek-thirdparty-pricing-2026-08-25.md）
- **只有官方 DeepSeek 端点支持隐式缓存**（OpenRouter 30 个提供商里唯一 implicit_caching=True）→ 99% 缓存命中工作流切第三方 = 缓存失效，成本反涨 3-6 倍（187M/天：官方 ¥18.7 vs Relace ¥56.8）
- **硅基流动最优**：输入 ¥1.00/输出 ¥2.00/**缓存命中 ¥0.02**（官方谷时的 40%）；base_url `https://api.siliconflow.cn/v1`，model `deepseek-ai/DeepSeek-V4-Flash-0731`；⚠️输入/输出是活动价，缓存是兜底价
- 阿里云百炼北京：¥1/¥2/¥0.2（缓存贵，不适合本画像）；超算互联网 Token Plan 9.9元/月 8000万词元、运营商词元套餐（电信 4.9元/1000万）理论更便宜但缓存计费规则待确认

## 6. DSH 换 LLM 源（2026-08-25 实践）
- GUI 设置→模型→**添加自定义提供方**：Provider ID（如 siliconflow）+ API 地址 + **API 协议选 openai-completions** + 密钥 + 模型列表。不要改 deepseek 官方提供方（其 adapter 会发 thinking/reasoning_effort 官方扩展参数，第三方可能不认）
- **换源必须开新对话**：旧对话历史会整体作为输入重发给新源，且对第三方是冷缓存（按 miss 全价计费），一次吃掉几十块。开新对话 = 干净起点，同会话内前缀稳定才能吃到缓存价
- dsh-llm-deepseek baseURL 优先级：插件配置 baseURL → $DEEPSEEK_BASE_URL → 官方；走 /chat/completions（OpenAI 兼容）
- 实测验证缓存命中的方法：连发带重复前缀的请求，对比账单单价（命中 ¥0.02 vs miss ¥1.00）

## 7. OpenRouter API 调研技巧（2026-08-25）
- 模型详情 endpoints：`/api/v1/models/{canonical_slug}/endpoints`（用 canonical_slug 如 deepseek-v4-flash-20260731，不是显示 id 的 0731）
- 价格字段：`input_cache_read`（缓存命中价）不是 input_cache_hit；全量列表接口无 endpoints 数组，需走 links.details
- 换算：¥ = USD×7.2×1.055（OpenRouter 平台费 ~5.5%）

## 1. 信任机制（exec 报 Not inside a trusted directory）
- 判定：工作目录在 **git 仓库内** + 仓库根在 `~/.codex/config.toml` 的 `[projects.'d:\路径']` 配 `trust_level = "trusted"`，缺一不可
- 非 git 目录条目无效 → 用 `--skip-git-repo-check`；路径格式 `d:\` 小写，`\\?\` 前缀不被识别（issue #19281）；改配置立即生效
- 新项目启用：`git init` → config 加 projects 条目

## 2. 沙箱与执行
- 命令执行必须配（0.149 实测，否则全部命令被拒 `blocked by policy`）：
  ```toml
  [windows]
  sandbox = "unelevated"   # elevated/unelevated；旧键 experimental_windows_sandbox 已移除
  ```
- 写文件：`-s workspace-write`（默认 read-only）；trusted 不影响沙箱策略
- 调用规范：`codex exec -m <模型> [-c model_reasoning_effort="xhigh|high"] "<任务>"`
  - **日常默认：`-m gpt-5.6-luna -c model_reasoning_effort="xhigh"`**（涟漪 2026-08-25 指示：平时用 luna 跟 terra）
  - **攻坚/复杂：`-m gpt-5.6-terra -c model_reasoning_effort="high"`**
  - **终极手段：`-m gpt-5.6-sol`**（涟漪 2026-08-25 指示：**实在搞不定再用 sol，因为 sol 开销太大**——禁止默认启用，必须先试 luna/terra，确认无解后才上 sol，且上 sol 前告知涟漪）
- `~/.codex/rules/` 残留白名单 rules 会挡命令（只读历史调试残留）——codex 命令被拒先查这里

## 3. 其他
- 代理（可选）：`~/.codex/.env` 配 clash（HTTP/HTTPS/ALL_PROXY=127.0.0.1:7897 + NO_PROXY），只影响 codex
- **DSH pwsh 沙箱跑 codex 必须 danger-full-access 会话**（workspace-write 下弹"应用程序无法正常启动"，沙箱拦管道通信）
- `subagent_codex` 工具：插件在 `~/.dsh/profiles/web/node_modules`（曾因缺 peer `dsh-sdk-protocol` 加载失败，已 `pnpm add` 修复）；需重启会话生效；未出现时用 pwsh 调 CLI 等价
- 登录：ChatGPT 登录（`~/.codex/auth.json`）；模型列表见 `~/.codex/models_cache.json`

---

## ⛔ 派单前先自查（涟漪 2026-08-25 追加，explicit 认可）

**鼓励用 codex plan；拿到 codex 的问题列表时，先逐条想自己是否能回答，能回答的自己回答，只有确实不能回答的才问涟漪。**

- 我的职责 = 消化 codex 的提问、把能自己判断的挡下来，让涟漪只面对真正需要他拍板的问题
- 和既有原则同族：不给用户当验证瓶颈（§5）、环境事实先行（§1.3）
- 判定顺序：codex 问 X → 我能否从上下文/档案/已有结论回答？→ 能：自己答再派 → 不能：带上下文问涟漪（不带上下文的问题不值得问）

---

## ⛔ codex 是武器：心得自记 + 反向审查（涟漪 2026-08-25 追加，explicit 认可）

**codex 是我的武器——不是黑盒外包。** 使用中沉淀自己的心得，主动记录。具体三点：

1. **心得自记**：每次派单后的实际观察（速度、质量、糊弄倾向、模型档位差异）自己总结写进经验层，不等涟漪问
2. **codex 不如意时如实记**：发现它不能如我意（糊弄、偷工、理解偏差）→ 记下来（坑、案例、模式），形成对它的"使用画像"——就像 2026-08-24 的 go test 谎报案例那样
3. **积极用它反向审查我**：让 codex 审查**我的理解**是否有偏差（不单向派活）。派单时对关键理解可以附带"顺便审查我这句话的理解对不对"，或单独让它盲审我的判断——盲审实证有效（2026-08-25 交叉审查抓到 8 个真问题）

- 与既有原则的关系：这比"交叉审查"走得更远——审查对象从 **codex 的产物** 扩展到 **我自己的理解**；是双向的：我审查它、它也可以审查我
- 判定顺序：派单前想 codex 会怎么理解 → 我自己的理解有没有隐含假设 → 用 codex plan / 盲审来对冲

---

<!-- 经验条目（v1.2 格式，explicit +2） -->
<!-- type: method | stream: sagitta | domain: delegation/communication | ack: explicit+2 | status: digested -->
<!-- source_task_id: 无 | supersedes: [] | counterexample: 若问题涉及涟漪才知道的偏好/权限边界，自己猜会错，此时必须问 -->

<!-- 经验条目（v1.2 格式，explicit +2） 2026-08-25 追加 -->
<!-- type: method | stream: sagitta | domain: delegation/communication | ack: explicit+2 | status: digested -->
<!-- source_task_id: 无 | supersedes: [] | counterexample: 反向审查时不能为了省事让 codex 盲审自己的产物自证清白——必须给独立视角/场景或第三参与者，否则审查无意义 -->

<!-- 经验条目 2026-08-26 凌晨 -->
<!-- type: lesson | stream: sagitta | domain: delegation/verification | ack: explicit+2 | status: digested -->
<!-- source_task_id: 无 | supersedes: [] | counterexample: 不能仅凭 smoke 桩通过就宣布插件可用——真实 cordis 加载链（依赖解析+Config schema API 兼容）才是分水岭 -->
<!-- 正文: pnpm file: 依赖是物理副本非链接，改源目录不传播；schemastery fork(3.18.1) 无 .optional() 需用 .default("")；修后需同步副本并重启会话注入 -->
