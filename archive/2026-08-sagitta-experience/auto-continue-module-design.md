# 自主推进模块（Sagitta Auto-Advance）— 实现规格 v1

> 状态：设计定稿，待 codex 实现。涟漪 2026-08-28 定义，Sagitta 2026-08-28 深化规格。
> 原则（涟漪）：不与其他模块（任务管理/记忆）强耦合；可视化切换"自主推进/自由聊天"；
> 自主推进模式下 AI idle 超 5 分钟且无待触发任务 → 自动代替用户发提示词；AI 输出【停止自主推进】→ 进程关闭。

## 一、总体形态（两个插件件叠加）

```
sagitta-auto-advance（cordis 包）
├── lib/index.js          # 服务端注册（apply/inject goal/agent/session 服务）——核心逻辑
├── lib/service.js        # Idle 定时器 + 待触发任务判定 + 提示词注入 + 【停止】协议
└── client/               # 前端（Web UI）悬浮窗
    ├── client.js         # 悬浮球 + 展开面板（模式开关 + 任务列表显示）
    └── ...（UI 组件）
```

## 二、后端核心（lib/service.js）

### 2.1 服务注入（对标 dsh-goal-round-driver 的 inject 形态）

```js
const inject = ["agents", "goals", "sessions", "client"];  // client 仅用于通知前端模式状态
```

### 2.2 待触发任务判定（复用 readyToDrive 的语义，直接可判）

一个 agent"无待触发任务"的充要条件（与 goal-round-driver `readyToDrive` 等价）：

```js
function hasNoPendingWork(ctx, agent) {
  // 无排队中的 goal round（competingQueued 等价物）
  if (queuedGoalRoundFor(agent)) return false;
  // inbox 无 next-step / next-turn 待处理
  if (agent.inbox.nextStep.length > 0 || agent.inbox.nextTurn.length > 0) return false;
  // 无运行中的子 agent / job（异步唤起源）
  if (runningChildrenOf(agent).length > 0) return false;
  if (runningJobs.length > 0) return false;
  // 当前不在"刚处理完一轮"的竞争窗口
  return true;
}
```

——判定点：**agent 进入 idle 时**（`agent/pre-step` 之后 / turn 结束进入 idle 的检查点，同 goal-round-driver 的 `agent.status === 'idle'` 检查点）。

### 2.3 Idle 定时器（5 分钟默认，可配）

| 事件 | 行为 |
|---|---|
| agent 进入 idle 且 hasNoPendingWork | 启动/重置 5 分钟定时器（记录 idleSince） |
| 任意活动信号（子 agent 返回、job 完成、新 user 消息） | 重置定时器 |
| 定时器触发且仍 idle 且仍无待触发 | 注入提示词（见 2.4），重置定时器 |
| AI 回复中出现【停止自主推进】 | 关闭自主推进进程（停表、不再注入），保持模式开关为关闭 |
| 模式开关关闭 | 停表、不注入 |

### 2.4 注入提示词（涟漪定稿，一字不改）

> 当前用户处于离开模式，并且希望你自主推进任务。
> 请确认是否已经没有任何可以自主推进的任务，即所有任务都卡在必须需要用户来行动，否则无法推进的状态上，并且这个行动无法亲自做出（如在网络上配置东西，或者做视觉验收等能力有限无法做的决定）的阻塞项。
> 如果面临决策但是可以自主做出（比如技术选型、具体策略的设计），那么应当作出决策并继续推进；如果只是完成了一个小的任务，那么应当继续推进大项目的下一个任务；如果面临一些危险的操作，可以在确保绝对安全的情况下继续推进（要求随时可复原）；如果面临一些重大的技术分支，可以先记录下来-存档确保可以回档（后续开发不退化）-记录选型供之后讨论和复盘，之后继续开发。
> 如果当前不存在 goal 或者 goal 的描述存在阻碍/不符合当前要求导致阻塞，可以编辑 goal 并恢复运行。
> 如果未来存在异步调用需要等待回复，并且当前确实没有其他值得推进的事情，那么可以停止并等待被异步唤起。
> 如果当前确实所有大任务都进入到阻塞状态，无法继续推进，或者需要等待异步唤起，那么请输出【停止自主推进】，并不要附加多余的解释，自主推进进程将会关闭。

注入方式：向 agent inbox 排一条 user 角色消息（source 标记 `auto-advance`），让模型作为下一轮输入。**与 goal-round-driver 的 `<goal_round>` 块同机制**，但独立于 goal。

### 2.5 安全与降级

- **不做任何破坏性自动操作**：注入的提示词要求模型"危险操作确保可复原/重大分支先存档"，插件本身只负责注入提问，不代模型执行。
- 插件升级自己遵循纪律：实现/修改必须 codex CLI，不手写（前科：手写插件导致 DSH 打不开）。
- 默认关闭：安装后不自动开启，需用户在悬浮窗/面板手动切到"自主推进"。

## 三、前端悬浮窗（client/client.js）

### 3.1 悬浮球

- 右下角悬浮球（可拖拽），常驻 Web UI。
- 点击展开管理面板。

### 3.2 管理面板（展开内容）

| 区 | 内容 |
|---|---|
| 模式开关 | 【自主推进】/【自由聊天】切换（调服务端注入的服务，持久化开关状态） |
| 任务列表 | 两侧任务显示：Sagitta 侧任务 + 用户侧任务（v1 从 TASKS.md 读取展示，只读不写；v2 再考虑交互） |
| 状态行 | 当前模式、上次注入时间、无待触发任务判定结果（若有 API） |

### 3.3 前端-后端通信

- 模式切换：前端调后端 service 暴露的 `ctx.client` 通道或 cordis 内置消息（`ctx.emit`/`ctx.broadcast`），后端收到后开启/关闭定时器。
- 状态回显：后端 broadcast 状态变化（mode/idleSince/injectedAt）→ 前端订阅更新 UI。

## 四、实现路线（codex 任务分解）

1. **M1 后端服务**（核心）：
   - 读 `@deepseek-ai/dsh-goal-round-driver/lib/index.js`（已读，readyToDrive/预留机制现成模板）
   - 读 `@deepseek-ai/dsh-client-ui-input-trigger`（/client 形态模板）
   - 实现 `lib/service.js`：idle 监听 + 5 分钟定时器 + hasNoPendingWork + 注入 + 【停止】协议
   - 实现 `lib/index.js`：apply/inject
2. **M2 前端悬浮窗**：client.js 悬浮球 + 面板 + 模式开关（调后端）。
3. **M3 验收**：
   - `pnpm run dev:web` 在跑的前提下 HMR 加载插件（检查 @sagitta 包挂载方式：cordis.patch.yml 追加 sagitta-auto-advance）
   - 打开自主推进 → 注入提示词出现 → 回复【停止自主推进】→ 进程停、不再注入
   - 子 agent 运行中不触发（待触发任务判定生效）
   - 模式开关可回切

## 五、验收标准（涟漪 2026-08-28 定义，逐条）

1. 悬浮窗出现、可点击展开面板 ✅
2. 面板显示两侧任务条目（v1 读 TASKS.md）✅
3. 打开自主推进模式后，idle 超 5 分钟且无待触发任务 → 自动发送上述提示词 ✅
4. 输出【停止自主推进】→ 进程关闭，不再自动重发 ✅
5. 子 agent 返回等异步事件能唤醒/重置计时 ✅
6. 模式切换可视化、可随时关 ✅

## 六、与其他模块的关系（涟漪指示：不强耦合）

- 任务管理模块 v0 = TASKS.md（文件）；本插件 v1 只读展示，不写。
- 记忆模块独立运行，不依赖本插件。
- 后续可合并：面板从 TASKS.md 升级为任务管理插件数据源时，本插件只换数据源接口。