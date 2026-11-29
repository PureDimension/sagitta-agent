# Sagitta 记忆库项目盘点

盘点日期：2026-09-03  
数据源：Cloudflare D1，经 `https://sagitta-memory.xjf16789.workers.dev/mem` 只读读取  
目的：为记忆库升级准备；本次没有写入、更新、归档或删除任何记忆条目。

## 读取口径

`worker/worker.js`（v1.4.0）规定的列表路由是 `GET /mem/{stream}`，不是根路径 `/mem?stream=...`。四个合法流为：`sagitta`、`ripple`、`personal-projects`、`company-projects`。

列表参数：

- `page`：从 1 开始，默认 1。
- `size`：默认 20，最大 100；本次统一使用 `size=100`，按 `page` 分页至 `page * size >= total`。
- `type`、`domain`、`status`：可选过滤；`domain` 是前缀匹配。
- 未指定 `status` 时，服务端默认排除 `archived` 与 `superseded`。本次在默认活动集之外，又分别读取了 `status=archived` 和 `status=superseded`，以覆盖库中保留的全部条目。

请求使用了本机 Clash 代理 `http://127.0.0.1:7897` 和 Cloudflare Access 双 key。没有调用单条 GET，因此没有触发 `last_access` 更新。

## 总量与四流分布

| 流 | 条数 | captured | corroborated | archived | superseded |
|---|---:|---:|---:|---:|---:|
| sagitta | 53 | 46 | 3 | 4 | 0 |
| ripple | 42 | 8 | 34 | 0 | 0 |
| personal-projects | 3 | 1 | 2 | 0 | 0 |
| company-projects | 16 | 8 | 8 | 0 | 0 |
| **合计** | **114** | **63** | **47** | **4** | **0** |

## 项目归类统计

归类采用大小写不敏感的字面命中：`domain`、`tags` 或 `content` 任一处出现项目关键词即计入该项目。因此项目命中数允许重叠，不把“提及某项目”擅自解释成该项目的唯一所有权。

| 项目/桶 | 关键词命中条数 | 说明 |
|---|---:|---|
| reachflow | **37** | 35 条仅命中 ReachFlow，2 条同时提到 Celis |
| celis | 6 | 3 条仅命中 Celis，2 条同时命中 ReachFlow，1 条同时命中 sagitta-agent |
| sagitta-agent | 21 | 20 条仅命中 sagitta-agent，1 条同时命中 Celis |
| lmy | 1 | 研究任务条目 |
| 通用/无项目关键词 | 52 | Sagitta 运行原则、DSH/基础设施、个人偏好及临时测试等 |

互斥组合对账：`reachflow` 35 + `reachflow+celis` 2 + `celis` 3 + `celis+sagitta-agent` 1 + `sagitta-agent` 20 + `lmy` 1 + `generic` 52 = **114**。

没有检出其他明确的项目关键词。`TradeFlow` 只在一条 ReachFlow 产品描述中作为对照名出现，未另立项目桶。

## 其他项目代表性条目

### Celis：6 条（字面命中）

- `51c60565-0e9a-499d-ac2b-719a0531d145`（sagitta/captured）：完成 Celis 代码公共层抽取、存储层去重，并修复队列文档写入的锁竞争问题。
- `e12ed094-e965-43b1-aa11-37d8318fcba1`（personal-projects/corroborated）：记录 Project Celis 本地落地快照、架构包和主项目精选文件。
- `eb94e8af-2fb0-4969-9361-8ef7667a03d2`（personal-projects/corroborated）：总结 Celis 的人格独立性实验目标，以及世界层、意识层和唤醒节律三支柱。
- `54e6568f-6086-4522-918f-80e57d518c0c`（sagitta/captured，交叉命中 ReachFlow）：记录 2026-08-26 的四任务推进，其中包含 ReachFlow 与 Celis 的进展。
- `07cfe5b5-b28d-4ac0-9e46-f6894df76c54`（company-projects/corroborated，交叉命中 ReachFlow）：记录 ReachFlow 阶段 2 真值确认，并注明 Celis 同步完成全量落地。

另有 `b55ba99b-ab23-4d95-b1f4-ffde2a3e0e87`（sagitta/captured）：正文仅以“像 Celis 一样”作比较，属于字面命中，语义上更接近通用的主动记忆节奏方法。

### sagitta-agent：21 条

- `c523105f-37e3-48b6-af75-d3d7d9ef8204`（company-projects/captured）：记录 sagitta-agent 单仓库自举工程的主线架构、安装和凭据边界。
- `5c3e368b-5700-48b2-ab1b-98c7c7a6b5a3`（company-projects/captured）：记录工程执行阶段启动及 manager/updater/memory/auto-advance 等并行实施。
- `92dbef79-b224-461b-b44e-1255dd9ddd76`（sagitta/captured）：记录单仓库上线里程碑、插件/preset/scripts/worker 参考结构和模板展开闭环。
- `d37b9811-1413-487c-9196-bcdb6a4f1c8c`（sagitta/captured）：明确 TASKS.md 是独立动态事实源，不能混入 sagitta-agent 仓库，并固化路径模板契约。
- `c7467858-d48b-4d46-b860-af0ee6b6cf8f`（sagitta/captured）：记录 task-enforcement-p1 五阶段完成、Worker 部署及云端任务闭环。
- `601a2dfe-d476-4bbb-a765-c12c6c2af760`（sagitta/captured）：记录 legacy tasks 的 `done_at` 形态导致严格快照失败，以及服务端序列化归一化修复。
- `29a0fcb3-91ee-4e7e-8525-64d42ec6c22b`（ripple/captured）：记录 2026-09-03 的任务系统架构重构讨论，包含项目→任务两层模型和 TASKS.md 退役方向。
- `721bcce9-0e7a-4238-8d79-6fecdf44ca2d`（ripple/corroborated）：记录任务系统强制力 v1 定稿及自主推进模式下的入向/出向约束。

### lmy：1 条

- `7c2e7b4e-e70a-4fae-9f8c-eefcccc1a0ac`（company-projects/captured）：记录扩散模型少步采样推理加速研究的 EOC、TCC/TCC2D、FORA 等方法线和服务器推进状态。

### 通用/无项目关键词：52 条

代表性条目包括：

- `eb2a3b60-7f64-4ced-bed9-1489ec1df7ac`：DSH preset/settings 的实际生效路径和配置机制。
- `0944d378-df62-4ba8-9b09-f41a547a987d`：memory_recall 查询模式的非 JSON 缺陷及列表模式缓解方案。
- `f8bfc8bf-6b96-41d7-ada5-b238121c68e4`：会话恢复时读取 TASKS.md、四流记忆和待背书条目的开场协议。
- `2b4856db-7804-475f-934a-310fb6621547`：Cloudflare Worker/D1 凭据用途和认证边界。
- `f2939ffd-ec0b-445d-87d2-02fae43b717f`：Sagitta 作为审计指挥者、把复杂工程交给 Codex 的工作原则。
- `892145fa-484a-4b47-a9bc-6387bbf54d69`：Codex 模型档位、成本和后台执行的使用规范。
- `fed340ad-953e-4945-ba6a-961ea34081cf`：长字符串、密钥、公钥和哈希值必须无损传递的纪律。
- `8e45f5f5-d00d-47f4-ae10-7e525773a03e`：后台子代理消息是排队而非已读，以及打断后再次触发的规则。
- `de26c7c2-714c-45f7-8e97-c4668950eba8`：无视觉能力时遇到图片应委托视觉子代理或 Codex，不应硬做 OCR。
- `1e90aa18-2b48-4fb0-ac55-f84ba1344846`（archived）：记忆链路自检用临时条目，已归档。

## ReachFlow 完整打捞清单：37 条

以下是按“`domain` / `tags` / `content` 任一处含 `reachflow`”筛出的完整列表。摘要只做盘点用途，迁移时应以条目正文为准。

### sagitta 流：19 条

1. `42edc2da-be90-40f1-bf18-a5c83569de85` · captured · `delegation/windows-debug-squad`：记录 Windows 调试小分队处理 ReachFlow 发布 spool 卡死及后续激活问题。
2. `344eb020-23f2-4dbe-aa8f-88f7dc65fc13` · captured · `projects/reachflow`：通过双端哈希核对排除线上混装，继续收敛 0x80280084 激活失配点。
3. `8a7d04da-4aee-4a17-b4a1-e42a76cbe866` · captured · `projects/reachflow`：重放服务器真实 credential/secret 在当前持久 AK 上通过，证明签发和传输链路基本正确。
4. `273507a7-9e98-4d31-8fc1-4b63b5a81e13` · captured · `projects/reachflow`：记录 ReachFlow 激活链路的五项指纹一致、TPM integrity 错误仍待 signer 对照实验收敛。
5. `7bcca7e1-15a2-4168-a058-61ecc6a50a46` · captured · `infrastructure/topology`：记录机器拓扑，其中包含 ReachFlow 分发服务器和 Windows 构建/验收端。
6. `46115b57-356e-4336-8c2a-1b5a44b13dec` · captured · domain 为空：给出 ReachFlow TPM2 ActivateCredential 失败的本地双闭环判别法。
7. `0ea9b4f9-2da7-48eb-b53f-5b924b99d552` · captured · `verification/TPM-activation`：通过匹配与不匹配 AK 证据重演，定位 0x80280084 为 AK Name 与服务器 credential 不匹配。
8. `18d98749-d880-4666-846d-ae8eabd60df2` · captured · domain 为空：记录 ci.4.2 构建发布成功，并增强 TPM provider stderr 诊断。
9. `fce24f67-c3a9-4a97-9c0c-c0d6d8d612cd` · captured · domain 为空：总结 PowerShell 管道污染原生进程二进制 stdin 的问题及 cmd 重定向解法。
10. `5bd0bb25-068b-4998-a086-94c4e8bce72b` · captured · domain 为空：记录用 DPAPI 解出 device-state 并以真实 AK 数据复现 ReachFlow 激活诊断的方法。
11. `4c097dc1-5104-4a7c-b513-cabf17f11033` · captured · `delegation/reachflow-core`：定位 C# PascalCase 与 Rust camelCase JSON 契约不一致导致的激活闪退。
12. `158afff3-0769-41b7-bca6-2f877848cd51` · captured · domain 为空：最终确认 ReachFlow Onboarding 的 .NET Mutex 跨线程释放是报错框真凶。
13. `4219774a-3c25-4cd8-afe3-21587f25670f` · captured · `verification/reachflow-ci3`：确认 update-host 的 tokio 嵌套 block_on panic，并以隔离线程方案修复。
14. `44fd2010-dd20-47b9-bdff-e856391c02ce` · captured · domain 为空：记录阶段 3 本地复现 Onboarding Mutex 错误及同步 Main/Task.Run 修复方案。
15. `be8bf34d-127a-4772-b4b7-e24fa9ae9887` · captured · domain 为空：记录真实安装验收抓到 update-host async 阻塞 panic 的证据和教训。
16. `5681123e-5491-4499-856b-cce71e021b16` · captured · domain 为空：记录真实 catalog 的 `velopack-full` 契约与本地 mock 自洽造成的发布漂移。
17. `1ba0b6b7-24b6-4ba8-be19-4c9637207321` · captured · `build/windows/tooling`：记录 DSH harness 需显式使用 PowerShell 7 执行 ReachFlow 构建脚本的环境约束。
18. `2759bed2-b2eb-4b2e-8ccd-043696fb9934` · captured · `build/reachflow-core/windows`：记录残留 DPAPI device-state 的旧 schemaVersion 导致构建 smoke 后失败及可逆处理。
19. `54e6568f-6086-4522-918f-80e57d518c0c` · captured · domain 为空（同时命中 Celis）：四任务推进纪要，包含 ReachFlow 阶段 1/2 和 Celis 落地进展。

### ripple 流：4 条

20. `a83152e4-b26b-48e3-b571-e486bc674f0d` · captured · `company-projects/reachflow/next-steps`：记录 MOTW 激活问题的产品化要求，最终用户必须能双击完成安装。
21. `351ec839-83db-4dd0-8574-d12d8b92c141` · corroborated · domain 为空：记录办公屏幕隐私、公司事务与 ReachFlow 客户数据的最小暴露边界。
22. `02c93955-4f61-4658-ae02-4c52721b0cd2` · corroborated · domain 为空：记录承担 ReachFlow Windows 构建和真实验收的新 Windows 机器。
23. `071e9c0e-d4d3-4f23-b382-6e84d3a87ad2` · corroborated · domain 为空：记录涟漪加入团队、合同和期权转换时间线，并注明 ReachFlow 所在公司背景。

### personal-projects 流：1 条

24. `8d62c328-1215-4bac-a137-353f98ff02b9` · captured · `projects/reachflow/distribution/windows-build`：记录 ReachFlow Windows 分发阶段 1/2 的侦察结果、构建工具链和缺失配置。

### company-projects 流：13 条

25. `891a659a-2340-40c4-a2ff-8ffa2bdb735e` · captured · `company-projects/reachflow`：记录 P0 干净卸载方案和实现完成情况，包含 Velopack、TPM AK 与状态目录清理。
26. `d3cbfdcb-7992-4d11-895c-18817577195a` · captured · `company-projects/reachflow/installer-plan`：记录 ReachFlow 安装产品化的 P0/P1/P2 分级方案和 per-user 决策。
27. `d96422a0-0ffe-490c-9ce1-36c96c8cabbc` · captured · `company-projects/reachflow/activation-motw`：记录 MOTW 缓解实验因 AK 状态变化未能裁决，以及继续实验的前置条件。
28. `bb621fe9-7ef5-4873-8635-a254cb386399` · captured · `company-projects/reachflow/installer-mechanism`：坐实 Velopack 安装壳与 ReachFlow 自研鉴权/激活/更新链的混合安装机制。
29. `547abf0a-86c2-4ba2-92b6-344788bff360` · captured · `company-projects/reachflow/activation`：结案 0x80280084 的 MOTW/ShellExecute 根因，并提出清 MOTW 或签名修复方向。
30. `871ae134-95f3-4a9f-94da-8ae0609ff6fb` · corroborated · domain 为空：记录 ReachFlow 阶段 1 双包构建完成及独立哈希复核。
31. `693dd13d-f662-412b-9267-a52f25ef976b` · corroborated · domain 为空：记录 admin 只用于确认 product/channel UUID，之后退役并改用受限发布账号。
32. `07cfe5b5-b28d-4ac0-9e46-f6894df76c54` · corroborated · domain 为空（同时命中 Celis）：记录阶段 2 SSH/UUID/签名证书等真值确认，以及 Celis 同步落地。
33. `3d706fe4-e37a-4ab7-a149-093ef38c1092` · corroborated · domain 为空：记录 ReachFlow 测试签名证书就绪及阶段 1 剩余真值。
34. `84007b24-7197-45bb-8613-9c6a51145e7d` · corroborated · domain 为空：记录阶段 1 所需 dotnet、Rust、Go、Velopack、PowerShell 等工具链就绪情况。
35. `e3ae80bf-ef1f-422f-b928-ffd223cd2bec` · corroborated · domain 为空：记录 ReachFlow 阶段 1 构建基准的深层路径、overlay 合并位置和输出目录。
36. `de580952-d840-4c38-8be4-53af74f7bdb1` · corroborated · domain 为空：记录 SSH-only 分发 overlay、受限发布账号、构建和发布阶段推进状态。
37. `97cb2f34-098a-43d5-b339-c975580a2bd4` · corroborated · domain 为空：概括 ReachFlow 的产品定位、存量客户激活商业闭环和可靠性原则。

## 给升级工作的直接结论

按涟漪“只有 ReachFlow 需要打捞”的指示，后续迁移候选的精确集合是上面 **37 个 ReachFlow ID**。其余 **77 条**不属于 ReachFlow 字面命中集合；其中仍有 Celis 6 条、sagitta-agent 21 条、lmy 1 条和通用/无项目关键词 52 条，是否删除或另行处理留给升级阶段决定。
