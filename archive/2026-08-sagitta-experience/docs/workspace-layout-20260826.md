# D:\workspace 布局与清理记录（2026-08-26）

> 2026-08-26 涟漪指示"搞完以后自己清理一下 workspace"。本文是清理判定记录 + 当前布局索引，
> 避免未来会话重复摸索"什么在哪、为什么留"。

## 清理原则

- 保留：有构建/审计/演进价值的；删除：研究素材、临时快照、旧阶段产物（使命已完成）。
- 涉及密钥/secret 引用的旧文件优先删（L1 纪律），有价值的先归档进 git 再删。
- 大件判断：`zhiyutech/extracted` 是阶段 1 构建基准（overlay 设计就是覆盖它），**必须保留**。

## 已删除（2026-08-26）

| 项 | 原因 |
|---|---|
| `research_dsh_memory/` `research_files/` | 记忆插件研究素材（已消化进记忆库） |
| `research_*.json/txt`（8 个） | 同上（GitHub 搜索结果快照） |
| `usage_data_*.zip` `usage-data-extracted/` | 一次性提取缓存 |
| `tmp-codex-debug.log` | codex 排障日志（结论已入库） |
| `tmp/`（全清，含 sagitta-design.md 已移走） | 网页快照/研究副本（已消化） |
| `tmp/memplugin/` | 插件范本研究副本（形态知识已入库） |
| `tmp-plugin-memory-readme.md` | 历史警告备忘（教训已入库） |
| `zhiyutech/*.zip`（v2/v4/SSH-Alignment-v1/tpm-handoff/stage12-dpop） | 旧阶段交付包（已被 20260826 overlay 取代） |
| `zhiyutech/ReachFlowCoreTest-...full.nupkg` + 同名解压目录 | 旧测试包（128.5MB + 303MB） |
| `zhiyutech/extracted/.../build-run-3.log` `cargo-build-err.log` | 旧构建日志 |
| `ReachFlow-overlay-20260826/`（解压目录） | overlay 已合并进基准目录，使命完成 |
| `.codex-go-build-cache/` | Go 构建缓存（114MB） |
| `.pptwork/`（PDF 提取工作目录，71.9MB） | 提取文本已消化进记忆，使命完成 |
| `.sshwork/`（旧 8/23） | 过时 admin API 调试脚本（含 secret 引用）+ scanjar 系列（已归档有价值部分） |
| `tools/go1.26.7.windows-amd64.zip` | Go 已装完，安装包冗余 |

## 保留（当前布局）

```
D:\workspace\
├── 涟漪_长期上下文与个人叙事存档_更新至2026-08-22.pdf   # 涟漪档案原件（保留）
├── ReachFlow-Windows-Distribution-SSH-Only-Overlay-20260826.zip  # 交付包原件（涟漪交付，保留）
├── sagitta-experience/        # ★ Sagitta 核心 git 仓库（记忆插件/设计/经验/归档）
│   └── docs/
│       ├── sagitta-design.md            # 设计文档（8/25 从 tmp 移入）
│       └── early-prototypes/memory-index.js  # 记忆模块最早原型（8/26 归档）
├── zhiyutech/                 # ReachFlow 构建/交付历史
│   ├── extracted/ReachFlow-Windows-Minimal-Distribution-Core-20260823/
│   │                             # ★ 阶段1 构建基准（overlay 已合并，out/ 输出在此）
│   ├── delivery/               # 回滚包 + TPM session 交付（审计保留）
│   ├── e2e-install/ mock-server/ tasks/  # 上阶段测试/任务痕迹（保守保留）
│   └── *.md（Handoff/TPM 状态报告）      # 审计价值
├── sshwork/                   # 上阶段 SSH 运维脚本集（full-chain/publish-api-v3~5）
│                              # （记忆插件原型已归档 git，脚本本身保留备查）
├── tools/tpm-e2e/             # TPM 端到端测试工具（阶段2 验收相关，保留）
├── keep-awake.ps1 etc.        # 防休眠脚本（保留）
├── memory_plugins_research.md # 记忆插件调研汇总（保留备查）
├── reachflow-*.md windows-build-env.md  # 历史 handoff/构建报告（审计价值）
└── .pdfwork/                  # PDF 提取工作目录（残留、待最终核实后清）
```

## 清理后空间

- 删除合计约 **15.9GB**（zhiyutech 旧 zip/nupkg ~129MB、extracted 旧日志、research 素材、tmp、
  .sshwork、.codex-go-build-cache 114MB、.pptwork 71.9MB、overlay 解压目录等）。
- workspace 顶层从 ~20 项杂乱 → 10 项以内，每项都有明确用途索引。

## 待核实

- `.pdfwork/`（含 pdf.txt 123KB 提取文本）：内容已消化进记忆，但删前确认无其他引用。
- `sshwork/` 内 `*.json`（art.json/rels.json/products-*.json）：旧阶段 API 响应快照，待确认后清。