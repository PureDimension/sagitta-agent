# Cloudflare 存储服务配置指南（Sagitta 记忆模块云端侧）

> 目标：把记忆模块的知识层（L2/L3/L4 半结构化 + delegations）落到 Cloudflare D1，Workers 提供 API，为 Sagitta 提供跨机器真相源。
> 定位：**私事层基础设施**——涟漪提供账号与部署资格，Sagitta 派 codex 实现并验收；密钥不明文化（见 security-discipline-2026-08-25.md）。

## ✅ 部署完成（2026-08-25 晚，VERIFIED）

- Worker `sagitta-memory`（ES Module 格式，`export default { fetch(request, env) }`，见 cloudflare-worker/worker.js）
- D1 binding 名：必须是 `DB`；AUTH_TOKEN secret 已注入（`env.auth_token:true`）
- Access 层：Application domain = `sagitta-memory.xjf16789.workers.dev`（**不是 void-island.com**——填错会 invalid state）；策略两条：Allow（浏览器）+ Service Auth（机器）
- 机器通道验收命令（全链路 200）：
  ```powershell
  curl.exe -sS --ssl-no-revoke -x http://127.0.0.1:7897 `
    -H "CF-Access-Client-Id: <id>" -H "CF-Access-Client-Secret: <secret>" `
    https://sagitta-memory.xjf16789.workers.dev/mem/health
  ```

## ⛔ 踩过的坑（实锤，防再犯）

1. **D1 binding 只认 ES Module 格式 Worker**——经典 `addEventListener('fetch')` 直接报错；codex 最初写成经典格式翻车 → 派单时硬性规定格式
2. **Cloudflare D1 Console 默认单条执行**——多语句 schema 必须"放入单事务"整体提交，否则后建索引先执行会 `no such table`
3. **Access Application 的 Domain 填错** → 浏览器访问 `invalid state`（OAuth state 不匹配）
4. **策略 Include 选了 Service Token 但 Action 是「允许」** → 机器请求仍需 IdP 登录（应选「服务身份验证」Service Auth）
5. **Secret 文件保存为 `CF-Access-Client-Secret: <token>` 整行** → 建 .env 时整行拷入，Access 校验永远失败（诊断：meta 里 `service_token_status:false`）→ 必须剥前缀只留裸 token
6. **curl.exe schannel + socks5h + Cloudflare TLS 握手不稳** → 加 `--ssl-no-revoke --tlsv1.2`，或换 `-x http://127.0.0.1:7897`（clash 混合端口）直接通

---

## 0. 需要的三样东西（按顺序）

| # | 服务 | 用途 | 免费额度（以 Dash 实际显示为准） |
|---|---|---|---|
| 1 | **Cloudflare 账号** | 一切的基础 | 免费 |
| 2 | **D1 数据库** | 记忆知识层真相源（entries + delegations 表） | 免费档：5M rows read/天、100k rows write/天、1GB 存储量级（官方页面见 [D1 Limits](https://developers.cloudflare.com/d1/platform/limits/)） |
| 3 | **Workers** | API 层（/mem/* /search /tree /consolidate /delegations /verify） | 免费档：10 万请求/天（[Workers Limits](https://developers.cloudflare.com/workers/platform/limits/)） |
| 可选 | R2 | 大文件/备份（当前记忆体积不需要，按需） | 免费 10GB 存储 + 一定操作配额（[R2 Pricing](https://developers.cloudflare.com/r2/pricing/)） |
| 可选 | Vectorize | 语义检索（设计里已明令 v1 禁 embedding，暂不配置） | — |

> 设计约束提醒：知识层走 D1，**宪法层（L0/L1核心/L5核心）仍走本地 git 文件**（见 design §1），Cloudflare 只承载知识层。

---

## 1. 创建账号

1. 打开 https://dash.cloudflare.com/sign-up
2. 邮箱注册（涟漪自己的邮箱，私事层），免费套餐即可
3. 完成后进入 Dashboard

## 2. 用 Dashboard 手动创建（最快路径，不需要本地 wrangler）

### 2a. 创建 Workers 项目
1. Dashboard → **Workers & Pages** → **Create** → **Worker**
2. 命名：`sagitta-memory`（示例，可改）
3. 创建后进去 → **Settings** → **Variables & Secrets**：之后放 API token 用（可选）

### 2b. 创建 D1 数据库
1. 在 Worker 页面 → **Bindings** → **Add** → **D1 database**
2. 选 **Create new database** → 命名 `sagitta-memory-db`
3. 它会自动生成 database_id 并绑定到 Worker

### 2c. 部署代码
1. Worker 页面 → **Edit code**（在线编辑器）
2. 粘贴记忆 API 代码（codex 实现后提供；schema 见 design §3/§4）
3. **Save and deploy**

> 手动路径完全够用（不用装 wrangler）。只有当你要做复杂 CI/CD 时才考虑本地 wrangler（见 §4）。

## 3. 用本地 wrangler（可选，更正式）

只有在你想要 git 管理代码 + 命令行部署时才需要：
```powershell
# 装 wrangler（node 已确认：v24.19 / npm 11.17）
npm install -g wrangler

# 登录（浏览器授权）
wrangler login

# 建库（会打印 database_id）
wrangler d1 create sagitta-memory-db

# 项目里写 wrangler.toml 绑定库
wrangler deploy
```
> 本地 wrangler 会写 `~/.wrangler` 凭据——按安全纪律，**别把凭据/token 明文写进任何提交或对话**。

## 4. 权限注意（最小暴露）

- Dashboard 账号密码：**只涟漪本人持有**，Sagitta 不碰
- 如需 codex 部署：用 **API Token**（Dashboard → My Profile → API Tokens → Create Token）：
  - 权限最小集：`Workers Scripts: Edit` + `D1: Edit`（只限 `sagitta-memory*` 资源）
  - Token 给 codex 时用环境变量注入，**不进代码库、不进对话明文**
- 危险操作（删库、改绑定）前：Sagitta 先给涟漪看确切命令再执行

## 5. 验收清单（部署后）

1. `GET /mem/health` → 200
2. `POST /mem/{stream}` 写一条 captured → 返回 id
3. `GET /mem/{stream}/{id}` → 读回一致
4. `POST /consolidate` 批量 digest → 状态变 digested
5. `POST /delegations` 记一条 delegation → `verification_result` 字段可检索
6. ack 信号：`ack_count` 递增逻辑符合 design §4（explicit +2 / unobjected +1，三前提防伪）

---

## 6. 成本纪律（防烧钱）

- D1 写 100k rows/天 + 5M reads/天，对个人记忆库（估 20 会话 × 百级调用）**富余一个数量级**
- 免费额度内**零花费**；超了才会计费（量级：个人使用短期到不了）
- 记住成本档案结论：输入 token 才是大头（缓存红利 + 上下文 64-128K），Cloudflare 存储本身几乎免费

## 7. 参考

- D1 Limits: https://developers.cloudflare.com/d1/platform/limits/
- Workers Limits: https://developers.cloudflare.com/workers/platform/limits/
- R2 Pricing: https://developers.cloudflare.com/r2/pricing/
- 记忆设计全文：`memory-system-design.md`（v1.2）