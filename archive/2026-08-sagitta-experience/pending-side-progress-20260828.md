# 支线任务进展沉淀（2026-08-28，subagent 因 codex 额度耗尽中断前的确认结论）

> 目的：两个支线 subagent 中途失败（额度耗尽，非模型问题），但关闭消息里带出了已确认的关键结论。
> 这些结论沉淀下来，等 codex 额度恢复后可直接续跑，不用重新调研。

## 支线 B：Sagitta 打包仓库 + 安装脚本（部署 macmini）

### 已确认：memory-plugin 的挂载机制（subagent 7dbeef45 关闭消息）

- DSH profile 的 `package.json` 里 `dsh.profile.bundles` 列 bundle；
- `@sagitta/memory-plugin` 用 **`file:` 依赖指向本地包**（私有包，**无法从 npm registry 安装**，必须随仓库携带源码）；
  - 已在 README.md 确认安装方式：`pnpm add "sagitta-memory-plugin@file:D:\workspace\sagitta-experience\memory-plugin"` 或相对入口挂载
- profile 的 `cordis.patch.yml` 做 **id-targeted 覆盖**（default preset + memory 的 proxy/envPath 配置项）；
- `.env` 是插件自己的 `envPath` 文件，**不是 DSH 启动环境**——打包时需要把 `.env.template` 随仓库提供，安装时复制为 `.env` 并让用户填值；
- 待确认（续跑时做）：
  1. 插件如何读 .env（config.js 的机制，读 README 已确认大半）
  2. DSH home 目录解析（macOS 上 `~/.dsh`？还是 `~/.dsh` 同构）
  3. Windows 上 `dsh` 命令如何启动（macOS 的对应启动方式）

### 打包结构建议（设计方向）

```
sagitta-bootstrap/
  preset.yml                 # 涟漪最终版：工作原则 + 项目管理 + 演进路径
  agent.cordis.yml           # 216+ 行完整 persona + 插件声明
  memory-plugin/             # 源码随包（file: 依赖，私有包不能走 registry）
  .env.template              # CF_ACCESS_CLIENT_ID/SECRET/DSH_MEMORY_PROXY 占位符
  install.sh                 # macOS：克隆→装 DSH→装 preset→装 plugin→配 .env→启动
  README.md                  # 安装说明 + 依赖清单 + 密钥配置步骤
```

## 支线 ①：记忆插件 GitHub 自动更新 + CF Worker 联动

### 已确认（subagent aeff8673 关闭消息）

- wrangler-action 方案（GitHub Actions 部署 Worker）方向可行；
- 还差两个确认：
  1. **wrangler-action v3 精确语法**（含 D1 迁移自动化的写法）
  2. **D1 迁移自动化**（worker 部署时自动跑 schema.sql / migrate-v12-to-v13.sql）

### 设计方向（auto-update-design.md 待完成）

```
sagitta-memory/                    # GitHub 仓库（涟漪创建）
  memory-plugin/                   # DSH 插件源码（file: 依赖用）
  cloudflare-worker/               # worker.js + schema.sql
  .github/workflows/deploy.yml     # push 触发 → wrangler-action 部署 Worker + D1 迁移
  README.md
```

### 联动机制（构想）

1. GitHub push → Actions（wrangler-action）→ deploy Worker 到 sagitta-memory.xjf16789.workers.dev
2. Worker 加 `/version` 端点返回当前版本
3. DSH 插件启动时调 `/version` 检查更新 → 提示用户 `pnpm update`

### 涟漪需要做（清单）

- [ ] 创建 GitHub 仓库（建议 private）：`sagitta-bootstrap`（预设+插件+安装脚本）、`sagitta-memory`（插件+worker+workflow）
- [ ] 提供 Cloudflare API Token（Workers + D1 写权限）→ GitHub Secrets：`CF_API_TOKEN` / `CF_ACCOUNT_ID`
- [ ]（可选）若走 npm registry 发布插件——目前决定不走（私有包，随仓库携带）

## 待办（codex 额度恢复后）

- [ ] 支线 B：续跑——确认 3 项挂载细节 → 搭仓库结构 → 写 install.sh → 本地验证
- [ ] 支线 ①：续跑——确认 wrangler-action v3 + D1 迁移语法 → 写 deploy.yml 草案 → 落盘 auto-update-design.md
- [ ] 主线：等 pwsh-1（实验 C 重放）结果 → 按 PASS/FAIL 二分定位 → 修复