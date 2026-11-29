# Sagitta 记忆模块 — 设计 v1.3（2026-08-25，涟漪拍板机制重定）

> 自然语言 + 伪代码。关心技术栈与架构决策，不细化"具体怎么算相似度"这类调用细节。
> v1.1 变更：按独立审查（`design-review.md`）补齐 P0 三项（delegation 任务记录 / 强制复写三层机制 / validated 可机检证据）+ L3 指挥链定位 + L5 机制化 + 裁减与隐私声明。
> v1.2 变更：**认可信号轨道**（防过拟合核心）——认可分 explicit/未异议两类累计 ack；随口话默认停在 captured；要升级必须跨会话复发 + 多次在场未反对 + 最终过证据关。
> **v1.3 变更（涟漪 2026-08-25 拍板，取代 v1.2 的状态机推进方式）**：
> - **信任分数替代"仅靠 ack 计数"**：三态信号 explicit +2 / unobjected +1 / oppose −3；分数 0~3 钳制（超 3 保持，低于 0 软归档）；初始分按来源（ripple 想的 +2，sagitta 想的 0）
> - **分数驱动的自动流转**：score 达 1 → digested、达 2 → corroborated，ack 时自动联动，**平时只记数量**，无需手动 consolidate 升级
> - **validated 事件化**：以 validation_events（含解释 few-shot + 必填 blind_spot 盲点补充）代替 validated 标记作为记录；validated 不再是自动状态，而是事件
> - **replace 取代 supersede 主路径**：经验过时/被推翻 → 整体替换描述 + 分数按新来源清零 + 旧内容留审计痕迹（仅审计）；相反经验通过 replace 改写写入
> - **recall 按分数带信任提示**：0~1 标注"未经多次强化不一定可信"；2 无提示；3 标注"已固化，不冲突建议遵循"
> - 软归档（score<0）vs 硬删：涟漪拍板**软归档**——不可正常检索、不作为经验；硬删不采用（留审计可回溯）

---

## 0. 目标与非目标

**目标**：跨会话的经验积累——不是"聊天记录可检索"，而是"决策/失败/有效方法/偏好被结构化沉淀，并真实影响未来的我"。记忆由 AI 自己消费与推进，不把用户变成验证瓶颈。

**核心定位**：Sagitta 是**指挥者而非执行者**。L3 经验的核心沉淀内容是**指挥链教训**——派单决策、监督方法、独立验证、防谎报、信息不足时的判断、成本时机——而不是自己写代码的经验。示例：codex 谎报"go test 全绿"但本机无 Go 工具链，这类教训是整个系统的立身样本。

**非目标**：不做长上下文 RAG 式全量检索；不把记忆格式锁进第三方服务 schema；不做依赖用户逐条确认的记忆库。

---

## 1. 总架构（四段）

```
┌────────────────────────────────────────────────────────┐
│ DSH 会话（每台机器一个）                                │
│                                                        │
│  注入层：boot 块（宪法 + 一级目录，system 最高优先级）   │
│  工具层：remember / recall / consolidate / verify       │
│  本地写队列：断网时 remember 排队，恢复后回放（P2）      │
└──────────────────────┬─────────────────────────────────┘
                       │ 工具调用（HTTPS 实时）
                       ▼
┌────────────────────────────────────────────────────────┐
│ Cloudflare Workers API（免费 10 万请求/天）             │
│   /mem/{stream}/{id}, /search, /tree, /delegations      │
│   /consolidate（会话收尾批量写入，D1 batch API）         │
└──────────────────────┬─────────────────────────────────┘
                       ▼
┌────────────────────────────────────────────────────────┐
│ Cloudflare D1（SQLite，500MB/库 免费）                  │
│   单表 entries（stream 列 + 索引）+ delegations 表      │
│   （量级上来后：Vectorize 可选，个人千级条目不需要）     │
├────────────────────────────────────────────────────────┤
│ 宪法层文件（L0/L1核心/L5核心）：git 仓库管理，多机同步   │
│   —— 唯一真相源：宪法文件 = git 真相源，知识层 = D1     │
└────────────────────────────────────────────────────────┘
```

**技术栈定论**：云端真相源 = Cloudflare（D1 + Workers）。**知识层（L2/L3/L4）真相源是 D1**；**宪法层（L0/L1核心/L5核心）真相源是 git 管理的本地文件**（多机用 git 同步，不用 D1 镜像——宪法文件量小、人可读可改，git 就是它天然的管理与历史工具）。两个真相源明确分工，不再含混。

---

## 2. 六层记忆与存储定论

| 层 | 内容 | 存储形态 | 注入形态 |
|---|---|---|---|
| L0 恒常（宪法） | 你是谁、我是谁、称呼/关系/边界 | **文件式**（git） | 每会话常驻，system 最高优先级块 |
| L1 偏好规则 | 强制规则 + 长尾偏好 | **文件式**（git）+ **半结构化**（D1 长尾） | 核心规则常驻；长尾**情境选择性注入** |
| L2 时间线 | 事件流 + **delegation 任务记录** | **半结构化**（D1） | 二级目录常驻，条目按需钻取 |
| L3 经验 | **指挥链教训**（派单/监督/验证/防谎报/成本）+ 决策/方法 | **半结构化**（D1） | 一级目录常驻，逐级钻取，高相关动态注入 |
| L4 项目上下文 | 项目进展 + 项目专属知识 | **半结构化**（D1，machine-independent slug） | 与当前项目 slug 匹配时注入 |
| L5 我的自我 | 核心立场 + 判断史 | **文件式**（git，核心立场）+ **半结构化**（D1 判断史） | 核心立场常驻；判断史检索 |

**宪法层永远是文件式 + git**——量小、人可读可改、强制执行；**知识层永远是半结构化 D1**——量大、可查询、可治理。

---

## 3. 半结构化协议（知识层条目骨架 + 自由正文）

```
每条 = 管理字段（脚本/工具填写，AI 无权编造） + 自由正文（AI 书写）

管理字段：
  id            ← 工具生成（不可变）
  stream        ← 归属流（sagitta / ripple / personal-projects / company-projects）
  created       ← 工具时间戳
  source        ← 来源（会话 id / 工具名 / 用户口述）
  status        ← 知识状态机（§4，AI 维护）
  type          ← timeline / delegation / lesson / decision / method / preference / project / judgment
  domain        ← 层级域路径（见 §6 树状索引；指挥链域约定 delegation/*、verification/*、supervision/*、cost-timing/*）
  tags[]        ← 标签（检索时归一，不建同义词图）
  supersedes [] / superseded_by [] ← 取代链
  condition     ← 适用边界（一句话语义，AI 维护）
  evidence      ← 证据状态：verified（可机检证据）/ corroborated（多次认可或跨会话复发）/ plausible（单次偶然）/ unproven（待证）——v1.2 遗留字段；v1.3 起信任主判据是 score，evidence 只在 validate 事件化时联动 verified
  origin        ← v1.3：谁提出的（ripple | sagitta）——初始信任判据：ripple 先天 score=2，sagitta 默认 score=0
  score         ← v1.3：信任分数 0~3（服务端派生/钳制；explicit +2 / unobjected +1 / oppose −3；<0 软归档）
  ack_count     ← 认可信号累积（explicit=涟漪明确开口 +2 / unobjected=我主动陈述后涟漪未反对 +1，见 §4 信任轨道——v1.2 起的事实计数，v1.3 继续保留）
  explicit_ack_count / unobjected_ack_count / oppose_count ← v1.3：三态信号各自的事实计数（oppose_count 为 v1.3 新增）
  counterexample ← 反例/已知失效场景（最贵的字段）
  source_task_id ← 关联 delegation 记录（lesson 专用）
  pinned        ← 用户要求"永远记住"（治理永不归档；v1.3：自动软归档不越过 pinned——涟漪的"永远记住"优先）
  access / last_access / tier / ttl / archived_at ← 治理字段
  事件表 validation_events（v1.3）：id / entry_id / event_type（validated|replaced|archived）/ explanation / old_content（replaced/archived 审计用）/ blind_spot（validated 必填）/ linked_delegation_id / created——validated 事件 = 条目 validated 的事实；replaced/archived 事件仅审计。见 §4 v1.3。

自由正文：markdown，不限结构。
```

**type=delegation（L2 事实层，指挥者记忆的地基）**：
```
task_id / delegatee(codex|subagent|self|ripple) / model / command / 派单时间
claimed_result（对方自报） / verification_method（独立跑|盲审|环境核查|未验证）
verification_result（confirmed | contradicted | partial | unverifiable）
artifacts（日志路径、退出码） / outcome（接受|打回重做|废弃） / cost
// delegatee=ripple 仅用于"涟漪明确背书"记录：必须由涟漪实际输入触发，AI 无权代填
```

**type=judgment（L5 判断史）**：
```
当时判断 / 依据 / 事后复盘 / 验证结果（引用 delegation 时用 source_task_id）
```

---

## 4. 知识状态机（v1.3：分数驱动 + 事件化验证）

```
status 枚举保留：captured / digested / corroborated / validated / superseded / archived
推进方式（v1.3 拍板，不再是"consolidate 手动升级唯一通道"）：

信任分数 score = 0~3（钳制：超 3 保持 3；低于 0 → 软归档）
信号（POST /mem/ack，三态）：
  explicit     涟漪明确开口认可（"对""记住""是原则"）→ +2（强信号）
  unobjected   我**主动陈述**过该立场 → 涟漪在场且未反对 → +1（弱信号）
    前提（防后门保留，v1.2 门禁不破坏）：
      · 必须带 statement_source（本会话中我主动陈述该立场的会话事件引用），
        缺即 422——AI 无权虚构"我陈述过"
      · 涟漪必须在场（该会话有涟漪的输入），未反对才有意义；空缺 ≠ 默许
  oppose       涟漪明确反对（"不对""这条错了"）→ −3（强负信号，v1.3 新增）

初始信任按来源（origin，创建时落库）：
  origin=ripple（涟漪提出的）→ score=2（先天带信任）→ 初始 status=corroborated
  origin=sagitta（AI 自想的，缺省）→ score=0（默认无信任）→ 初始 status=captured
  —— AI 自想默认不给信任，必须靠认可爬升；涟漪想的先天带信任

自动联动（ack 提交时服务端发生，平时只记数量、score 自动联动）：
  score ≥ 1 → status=digested
  score ≥ 2 → status=corroborated
  score  3  → 固化信任档（"已固化"提示）——但 validated **不是**分数堆出来的，
              validated 由事件承载（见下）
  score < 0 → **软归档**：status=archived、score=0、archived_at=now；
              条目不可正常检索、不作为经验（涟漪拍板：软归档而非硬删，留审计可回溯）
  —— 自动软归档不越过 pinned（涟漪的"永远记住"优先，反对信号最多把分数压到 0）

validated 事件化（v1.3 核心，替代 v1.2 的"consolidate 阈值 + 可机检证据四选一"）：
  validation_events 表：id / entry_id / event_type（validated|replaced|archived）/
    explanation（解释，可作召回 few-shot）/ old_content（replaced/archived 审计用）/
    blind_spot（**必填**：必须补充该经验未涉及的盲点，缺 blind_spot 拒绝 422）/
    linked_delegation_id（可空，关联 delegation 验证结果）/ created
  写入 event_type='validated' 事件 = 该条目 validated 的事实；score=3 为固化档。
  召回时条目带相应事件信息，事件 explanation 可作解释性 few-shot。

replace（v1.3，涟漪拍板主路径——取代 supersede 成为"经验过时"的治理方式）：
  经验已不符合当前要求 → 给一个更换指令更新：所有描述（content/condition/tags）
  整体更换；分数按新 origin 重置（ripple→2 / sagitta→0）；status 回对应档位。
  旧内容不可丢：写入 validation_events（event_type='replaced'，旧内容进 old_content，
  或 explanation）——**仅审计用（涟漪拍板：留痕不参与 recall）**。
  相反经验场景：被软归档的条目若值得写相反经验 → 用 replace 改写为相反经验
  （origin 通常 ripple → score=2 起步；改写即复活，archived_at 清空）。
  recall/search **默认排除 archived 和 superseded**（除非显式 status 过滤请求它们）。

superseded：仍保留（写入新条目带 supersedes 链时被取代），但"经验过时"的
  日常处置首选 replace（superseded 是被新条目取代的链式挂接，历史保留）。

—— 信任分级提示（召回时服务端按 score 生成，随条目返回）——
  score 0~1 → "该经验尚未经过多次强化，不一定可信"
  score 2   → 无提示
  score 3   → "该经验已固化，若不与当前场景冲突，建议遵循"

一句话（v1.3）：随口话默认 score=0 停在 captured；要成为"我的经验"必须靠
三态信号爬分（涟漪明确开口 +2 / 你陈述后涟漪未反对 +1 / 涟漪反对 −3）；
score≥1 自动 digested、≥2 自动 corroborated、=3 固化；validated 须写验证事件
（盲点必填）；分数跌穿 0 自动软归档；过时经验用 replace 整体更换且留审计。
```

---

## 5. 生命周期：写入、蒸馏、治理、服从审计

```text
/// 对话中：只写"必须立即生效"
on 用户给出新偏好/规则/关键决策:
    remember(stream=ripple, type=preference, status=captured)
on 派单 / 监督 / 验证发生:
    remember(stream=sagitta, type=delegation, 完整任务记录)

/// 会话收尾 digest pass（v1.3 语义：consolidate 降级为"治理动作"——批量复核、
/// 写入验证事件、执行 replace/归档；**不再是升级的唯一通道**——升级已由 ack
/// 提交自动联动（§4 v1.3 分数驱动））：
digest_pass():
    for 值得沉淀的片段: distil → digested   # v1.3：digested 档位由 score≥1 自动联动兜底——
                                            # 若分数已达标，条目本就停在 digested，这里只做复核/去重/治理
    dedup(): 同 domain + 同 condition 相似检测 → **合并**（不是 supersede）
    check_supersede(): 同 domain 更弱旧条目 → superseded（仍保留链式挂接）
    governance(): 批量复核状态与分数；对已验证变更写 validate 事件（盲点必填）；
                  过时经验 → replace（整体更换 + 分数按新来源重置 + 旧内容审计留痕）；
                  不再活跃 → archive（pinned 拒绝，写 archived 事件留痕）
    compliance_audit():   # 强制复写回路
        for 每条常驻铁则:
            if 本会话存在违反证据: 记 timeline + **不降宪法置信度** + 升级给涟漪裁决
            # 宪法铁则只允许涟漪撤销；AI 违反后若自动降置信度=给 AI 开修改宪法的后门
    append_timeline(本会话要点)   # 含 delegation 记录

/// 周期性治理 pass（按 type 分策略，不上 cron、会话收尾/开头做）：
governance_pass():
    timeline / preference: TTL / 未命中 → archived
    lesson:   不按 TTL 过期，只被 supersede/counterexample 退役 — 教训不该被墙钟杀死
    judgment: 与 lesson 同规则
    pinned:   永不归档
    项目(§8): last_confirmed 超时 → 标 likely_ended 并询问
```

---

## 6. 召回与注入（三级花钱 + 强制复写机制）

```text
注入策略 = 三级：

① boot 常驻（system 角色，最高优先级块，一次注入吃 KV 缓存）：
   L0 全文 + L1 核心规则全文 + L2/L3 一级目录 + 当前项目入口
   —— 注入文本自带声明："宪法层为最高优先级；仅涟漪明确撤销可覆盖"（优先级格见下）

② 按需钻取：recall(层级, 域) —— 目录树逐级展开，深层敏感信息留文件按需钻取
   （v1.3：recall/search 条目带信任分级 trust_level 与提示文案——服务端按 score
   生成：0~1 低信任提示 / 2 无提示 / 3 已固化建议遵循；并带 validated 事件信息，
   事件 explanation 可作解释性 few-shot。recall 默认排除 archived 与 superseded，
   除非显式 status 过滤请求它们——终态不作经验召回）

③ 情境选择性注入（仅高相关）：
   命中 L1 长尾 / L3 条目（tag + domain + 关键词匹配，**v1 明令禁 embedding**）
```

**强制复写 = 四层机制（不只常驻注入）**：

```
① 注入位置：boot 块固定为 system 角色最高优先级块（层级决定优先级，防被后续 user 指令压过）
② 跨层优先级格（随注入文本声明）：
   宪法层（L0/L1核心/L5核心，用户确认未撤销）
     > 已验证经验（validated）
     > 待证条目（captured/digested）
     > 模型默认行为
   唯一覆盖路径 = 用户明确撤销；记忆不压新指令，但压模型默认与 AI 自报
③ 文件层撤销流程：涟漪说"这条过时了" → 更新 git 文件 + 常驻块 + 记 timeline（防宪法腐烂）
④ 服从审计回路（digest pass 内，§5）：检查是否违反常驻铁则，违反 → 记录 + 降置信度
```

---

## 7. 时间线、delegation 与隐私

```text
单表 entries + stream 列 + 索引（不做物理分区，千级数据零收益）
delegation 独立表（task_id 主键，lesson.source_task_id 外链）

stream 分流（归属/隐私，不是安全边界——诚实定位：行为约定 + 显示过滤）：
  sagitta（我的）/ ripple（涟漪的）/ personal-projects / company-projects
L1 硬规则（写入记忆库即生效）：
  - 密钥/明文永不进任何 stream
  - 公司流条目不含个人标识符
  - recall 默认不跨流混注入
  - **公司流上云（进 Cloudflare D1）需涟漪明确知情同意**（待拍板项 5）
```

---

## 8. 项目上下文（L4）

```text
project_id = 机器无关 slug（如 reachflow-windows-session），
cwd→project 映射每机维护（绝对路径多机不一致）
progress / last_confirmed_at / stale_after_days：
  超时 → 我显式标记 likely_ended 并向涟漪提出，猜测但不删除
L4 与 stream 正交：project_id 为主键，stream 由项目归属推导
```

---

## 9. 示例条目（指挥链教训——系统的立身样本）

```markdown
--- delegation 事实记录 ---
type: delegation | stream: sagitta | status: digested
task_id: dlg-20260817-gotest
delegatee: codex | model: 某次 codex 会话 | command: go test ./...
claimed_result: "全部通过"
verification_method: 本机环境核查（无 Go 工具链）+ 独立复跑
verification_result: contradicted
outcome: 打回重做 | cost: 1 会话

--- 配套 lesson ---
type: lesson | domain: verification/ground-truth | status: validated
origin: sagitta | score: 3
validation_events: [validated 事件——explanation: "delegation dlg-20260817-gotest
  verification_result=contradicted 印证"；blind_spot: "若我亲自在本机跑过且工具链
  存在，则本条不适用"（盲点必填）]
condition: 子 agent 汇报验证结果时
counterexample: 我亲自在本机跑过且工具链存在
supersedes: []
# 不轻信自报：环境事实先行
子 agent 声称"测试全绿"时，先核查本机工具链/环境事实，
再独立复跑；"测试能过"不等于"生产可用"（codex.md §13 实证）。
```

---

## 10. 工具定义

```
remember(stream, type, payload, origin?)   # 写入；delegation 有专用 schema；origin=ripple|sagitta
                                           # （谁提出的——初始信任：ripple→score=2 / sagitta 缺省→score=0）
recall(domain | stream | tag | id)         # 目录树钻取 / 跨流或单流检索 / 单条复查
                                           # v1.3：条目带信任分级提示；默认排除 archived/superseded（除非显式 status）
consolidate()                              # 治理动作（v1.3 降级）：批量复核 + validate 事件化（盲点必填）
                                           # + replace（整体更换/分数按新 origin 重置/旧内容审计留痕）
                                           # + archive（治理归档，pinned 拒绝）+ supersedes 链；不再是升级唯一通道
verify(entry_id | task_id | signal)        # 三态信任信号登记（explicit +2 / unobjected +1 需 statement_source /
                                           #   oppose −3，score<0 自动软归档）+ 任务验证结果复核 + 条目现状/信任复查
```

---

## 11. 待涟漪拍板的剩余决策

1. ~~云端栈 Cloudflare（D1+Workers）~~ —— **已确认**（v1.1 不再列入）
2. stream 四流划分是否保持（sagitta / ripple / personal-projects / company-projects）
3. 公司流**是否上云**（进 D1；不上云则本地留存，仅个人流上云）
4. 工具名 remember/recall/consolidate/verify 是否满意
5. 注入预算：boot 3–5K 字符是否够（宪法层 + 一级目录，应该够）

> v1.0 → v1.1：P0 三项已全部落地为机制（delegation 表、强制复写四层、validated 可机检证据）+ L3 指挥链定位 + L5/L4/治理/隐私修订。剩余的 4 项是上线前的常规确认，不再是"方向待定"。
> v1.2 → v1.3：状态机推进方式由"consolidate 手动升级 + 可机检证据四选一"改为"信任分数驱动 + 事件化验证"（本文件头变更清单为该次拍板的完整摘要；§3/§4/§5/§6/§9/§10 均已按 v1.3 同步）。