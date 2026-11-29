# Sagitta 记忆模块设计 — 第二轮复核（v1.1，终审）

> 审查对象：`memory-system-design.md` v1.1（经第一轮审查修订）
> 对照基准：`design-review.md`（第一轮 P0/P1/P2 清单）
> 结论：**需补一项**。P0/P1/P2 全部落地（P0 零未落地），但有 1 条 P0-3 精神的残余裂缝 + 若干 v1.1 引入的自洽性问题，须补一项后上线。

---

## 一、P0/P1/P2 复核表

### P0（不落地核心理念不成立）

| # | 项 | 判定 | 理由 |
|---|---|---|---|
| 1 | L2 delegation 任务记录 + source_task_id 关联 | **已落地** | §3 定义了完整 schema（task_id/delegatee/model/command/claimed_result/verification_method/verification_result/artifacts/outcome/cost 全部在场），source_task_id 在管理字段中声明为 lesson 专用；§9 用 dlg-20260817-gotest 完整示范了 delegation 事实记录 + 配套 lesson 的配对。备注：§9 lesson 用 `evidence:` 字符串引用任务而非展示 source_task_id 字段本身（可接受，但示例没演示字段用法） |
| 2 | 强制复写四层机制 | **已落地** | §6 四层齐全：① boot 固定 system 最高优先级块；② 跨层优先级格（宪法>已验证>待证>默认，唯一覆盖=用户撤销），且 §6 ① 明写"注入文本自带声明"；③ 文件层撤销流程（涟漪说→更新 git 文件+常驻块+记 timeline）；④ §5 digest pass 内 compliance_audit（违反→记录+降置信度+提示涟漪）。注意：④ 与 ② 有矛盾，见 v1.1 新问题 1 |
| 3 | validated 可机检证据（四选一禁自述）+ 文件层多机同步 | **已落地** | §4 明写四选一（delegation.verification_result / 构建日志·退出码 / 涟漪背书 / 禁 AI 自述）；§1 明确双真相源分工：宪法文件=git 真相源（多机 git 同步），知识层=D1，不再含混。备注：背书记录在 schema 中无位置（delegatee 枚举为 codex/subagent/self 不含涟漪），且无触发约束——见 v1.1 新问题 2 |

### P1（决定系统质量）

| # | 项 | 判定 | 理由 |
|---|---|---|---|
| 4 | L3 指挥链定位 + domain 前缀 + 示例换 go test 幻觉 | **已落地** | §0 明写"L3 核心沉淀=指挥链教训（派单/监督/独立验证/防谎报/信息不足/成本时机）"；§3 domain 约定 delegation/*、verification/*、supervision/*、cost-timing/*；§9 示例已整个换成"go test 全绿谎报"完整样例（含 verification_result=contradicted、outcome=打回重做） |
| 5 | L5 判断史 schema + supersede 演化 + pinned 保护 | **已落地** | §3 type=judgment（当时判断/依据/事后复盘/验证结果，引用 delegation 用 source_task_id）；supersede 链为条目级通用机制，judgment 天然继承；pinned 在管理字段 + §5 治理"pinned 永不归档"。备注：AI 主动发起改核心立场的流程仍未写（只有涟漪驱动的撤销流程），但文件变更侧已有流程，属可接受留白 |
| 6 | verify 工具定义 | **已落地** | §10 已定义：verify(entry_id \| task_id)，证据新鲜度复检 + 任务验证结果复核，与 validated 联动。不再是幽灵工具 |

### P2（抽查）

| # | 项 | 判定 | 理由 |
|---|---|---|---|
| 7 | 裁减：单表、tags 查询归一、禁 embedding | **已落地** | §1/§7 单表 entries+stream 列+索引（不做物理分区）；§3 tags"检索时归一，不建同义词图"；§6 ③"v1 明令禁 embedding" |
| 8 | 治理按 type 分策略 | **已落地** | §5 分策略：timeline/preference 走 TTL；lesson 不按 TTL 只被 supersede/counterexample 退役；judgment 与 lesson 同规则；pinned 永不归档 |
| 9 | digest 防重复 | **已落地** | §5 dedup()：同 domain+同 condition 相似 → **合并**而非 supersede |
| 10 | 隐私声明 | **已落地** | §7：定位为"行为约定+显示过滤"非安全边界；L1 硬规则（密钥明文永不进任何 stream、公司流不含个人标识符、recall 默认不跨流混注入、公司流上云需涟漪知情同意）。备注：该声明的待拍板项编号写错（"待拍板项 5"实为 §11 第 3 项），勘误级 |
| 11 | L4 机器无关 slug + 每机映射 + 与 stream 正交 | **已落地** | §8：project_id=机器无关 slug、cwd→project 映射每机维护、project_id 为主键 stream 由归属推导 |

**P0 是否有未落地项：无。三项均以机制形式落地。**

---

## 二、v1.1 新问题（真问题，不凑数）

1. **服从审计回路与宪法权威自相矛盾（真问题）**：§5 compliance_audit 对"违反的常驻铁则"**降置信度**，但 §6 ② 承诺"宪法层最高优先级，唯一覆盖=用户撤销"。两条合起来等于：AI 违反宪法 → 系统自动削弱该条宪法的置信度 → 违反行为本身成了修改宪法的路径——这正是"唯一覆盖=用户撤销"被开的后门。修正方向：宪法铁则违反只记 timeline + 提示涟漪裁决，不降置信度；置信度机制只适用于非宪法规则（L1 长尾、L3 经验）。一行改动。
2. **残留自我背书路径（真问题，P0-3 的裂缝）**：① "涟漪背书（背书本身是条 delegation 记录）"——delegation 的 delegatee 枚举（codex|subagent|self）不含涟漪，背书记录在 schema 里没有位置；且没有"背书必须由涟漪实际输入触发、AI 无权代填"的约束，不补这条，AI 自写"涟漪已背书"就是换皮的自我背书。② judgment 的"验证结果/事后复盘"字段与 validated 四选一门槛未锁死——judgment 升 validated 是否同样适用四选一没写，而复盘本质是自述，存在绕过路径。各补一句话即可。
3. **"用户撤销"与"普通新指令"的裁决未定义（真问题，次要）**：格子说唯一覆盖=用户明确撤销，§6 又说"记忆不压新指令"。一条非撤销的普通新指令与已验证经验冲突时谁赢？未给合成规则。建议一句：普通新指令压过已验证经验、但压不过宪法；撤销动作才压得过宪法。
4. **宪法层内部（L0/L1核心/L5核心）无次级排序（次要）**：三者同属最高级，互相冲突时无裁决。
5. **文档自洽性勘误（勘误级）**：§7"（待拍板项 5）"应为 §11 第 3 项；source_task_id 在管理字段标"lesson 专用"却在 judgment schema 使用；§9 示例未展示 source_task_id 字段（用 evidence 替代）。版本号与"剩余 4 项待拍板"的计数自洽，云端栈确认已正确移出待拍板。

**delegation 仪式感负担**：真实存在——§5"on 派单/监督/验证发生：remember(完整任务记录)"把完整字段绑定到每次派单，codex 会话一开就有多个任务。廉价化一句话：**按 outcome 分层——接受且无验证动作的派单只落一行 minimal（task_id/delegatee/model/command/outcome），打回/废弃/做过验证/产出教训的才写完整字段**；这同时让"完整记录"成为稀有信号，检索价值反而更高。

**P2-12 抽查补充**：离线写队列已进 §1（本地写队列+恢复回放）；L0/L5 最小子集注入已写（§6 ②"深层敏感信息留文件按需钻取"），但"取得涟漪知情同意"未写——半落地，勘误级。

---

## 三、最终结论

**需补一项。**

要补的一项（合并为一条）：**把"涟漪权威"约束补进证据与审计回路**——① 宪法铁则违反不自动降置信度，只记录并升级给涟漪裁决；② 背书记录必须由涟漪实际输入触发，AI 无权代填（delegatee 枚举补 ripple 或背书单列类型）；③ judgment 升 validated 同样适用四选一。其余（优先级格的新指令裁决、宪法层内部排序、编号/字段勘误、delegation 分层记录）作为同轮勘误顺手修掉，不再单列。

**一句话总评**：v1.1 把第一轮的三个核心指控全部落实成了机制，示例、命名、治理、隐私都到位，剩的是"涟漪权威"最后两条缝没缝死和几处标注错位——缝上这一针，可上线。
