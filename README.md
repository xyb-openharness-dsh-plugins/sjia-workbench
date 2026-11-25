# 小幼宝 · 全身型幼年特发性关节炎工作台 (sJIA)

面向全身型幼年特发性关节炎（sJIA · 小幼宝 SjiaPal · 罕见病 #74 / 国家目录 #436）患儿家长与随访团队的本机优先工作台：Ravelli 2016 巨噬细胞活化综合征（MAS）早期预警与 sJIA-LD 肺病监测、铁蛋白/血小板/纤维蛋白原/AST/CRP/最高体温/激素日剂量/JADAS 评分 4 组 8 项指标与一图秀、托珠单抗/阿那白滞素/卡那单抗/激素减停历程与 MAS 急诊防线专护

这是接入骨架，尚未实现真实业务。初始化后先将 [项目设计提示词](docs/DESIGN-PROMPT.md) 交给当前Agent；它应展示实际路径并以已有用户/场景/流程素材对齐设计者、研究与取舍原则。癌种项目另有 [完整专用提示词](prompts/NEW-CANCER-WORKBENCH.md)。需求见 [BRIEF](docs/BRIEF.md)，规格见 [SPEC](docs/SPEC.md)，任务见 [TASKS](docs/TASKS.md)；先读 [AGENTS](AGENTS.md)。CLI输出交接与首问，实际对话由Agent接续。

## 疾病概要

### 1. 定义
全身型幼年特发性关节炎（Systemic Juvenile Idiopathic Arthritis, sJIA · 罕见病 #74 / 国家目录 #436）是儿童期起病的多基因自身炎症性疾病，由固有免疫过度活化及 IL-1、IL-6、IL-18 等促炎细胞因子失控驱动；典型表现为每日弛张高热（≥39 °C）、一过性鲑鱼红皮疹、关节炎与浆膜炎，约 10% 显性并发巨噬细胞活化综合征（MAS）。

### 2. 医学资料规范和指南情况
本台依据 ACR 2021 sJIA & MAS 指南、PRINTO/EULAR/ACR 2016 Ravelli MAS 分类标准、2024 EULAR/PReS Still 病共识及 sJIA-LD 多中心研究整理客观字段结构，明确标注来源与原件状态，不作诊断或个体推荐。

### 3. 目前治疗全景概要
按临床路径涵盖全身糖皮质激素桥接与阶梯减停、IL-1/IL-6 生物制剂（阿那白滞素、卡那单抗、托珠单抗）、甲氨蝶呤与小分子靶向治疗、MAS 大剂量激素冲击/环孢素/抗 IFN-γ 抢救、sJIA-LD 肺病筛查及康复随访支持；以上是文献与指南里列出的手段类别，不代表任何一项适合你，选哪一个需要问你的医生。

### 4. 发展趋势
围绕 Still 病连续谱早期机会窗、抗 IFN-γ（Emapalumab）与 IL-1β/IL-18 双靶点（MAS825）及 sJIA-LD 自然史登记持续演进；本台 ClinicalTrials.gov 离线快照共收录 72 条真实研究（硬性排除健康受试者与预防性疫苗），所有条目登记状态一律标为「未核实」。

## 开发顺序

先共创SPEC和候选数据关系，再交付HTML交互工作台；由用户确认对应版本/模块后，复核SCHEMA/API并实现生产功能。确认记录见docs/PROTOTYPE-REVIEW.md；模型不依赖前端Tab/流程。模板骨架不是业务已确认。

## 当前能力

- 一个 DSH 工作台注册、认证的健康接口、版本展示与标准/大字切换。
- 已明确选择布局：business-first。business-first 使用 customFrame；模板不创建会话或复制聊天。需要 AI 协助时按官方合同接入原生 conversation 和会话管理。
- 无业务数据库、无演示患者、无真实密钥；所有业务页按确认 spec 逐项实现。

## 开发与本地验收

需要 Node.js 22+、Git、包管理器和可用 DSH Desktop；采用 SQLite 时另核验 node:sqlite 版本条件。宿主 peers 的范围仅是模板基线，请与目标 Desktop 实际依赖核对。

```bash
npm install
npm run check
npm run pack:check
npm pack
```

`npm run check` 只保证"能装"（语法 + 装包合同），第一天就该是绿的。`npm run audit` 管"还是不是家族里的一员"：版本三处一致、`lib/layout.js` 面板参数单一来源、检查链完整、文档与密钥卫生，**只看代码与文件，不看文档自述**。新项目刚生成时 audit 必然有 fail，那是待办清单；交付/发布前必须清零，存在 fail 不得发布（`npm run release:check` 一次跑完两者）。

跑的时间点：**每次改完**跑 `check`；**G2 原型确认后、写业务代码前**先跑一次 `audit`（这时缺的多是 `lib/layout.js`、`VERSION` 这类结构，越早补越便宜）；**交付/装机前**必须跑 `release:check`；**发布或投稿前**把 `npm run audit --json` 的 `xx/xx 通过 · N 失败 · M 待人工` 抄进 `docs/RELEASE.md` 的「家族一致性」一行。`✗` 是结构缺口（补齐，或在 `docs/DEV-REQUIREMENTS-<日期>.md` 写明偏离理由并由用户确认），`!` 是需人工判断的项（逐条给「已人工确认 / 确实没有」）。

`npm install` 可能按 npm 策略解析 peer；勿为消警告重复打包宿主 runtime。客户端本身是单文件；引入 TS/组件库后需添加构建步骤并保留单文件导出。

本地安装入口以当前 Desktop/CLI 帮助为准。安装后按 [docs/06-VALIDATION-AND-RELEASE.md](docs/06-VALIDATION-AND-RELEASE.md) 与官方自测完成真实 UI 验收，并填写 [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md)。静态检查不代表已加载。

Logo 来源与使用限制见 assets/README.md。许可证、作者、仓库/发布策略由本项目维护者确认后填写；模板默认为 private/UNLICENSED。

感谢小x宝社区、DataElement 社区，以及 sam / hhx / 繁华的 ❤️ 贡献。

初始化来源记录见 `.dsh-wb-starter.json`。更新社区脚手架不会覆盖本项目；需要升级时先用相同确认配置在临时目录生成，再审阅差异。CLI 用法见 [docs/CLI-GIT.md](docs/CLI-GIT.md)。

## HTML先行与数据演进

业务开发前先交付HTML交互工作台原型、实际预览并由用户确认版本/hash和范围。数据设计先区分领域事实、流程状态和页面读模型，走查前端/流程变化、兼容与迁移；原型对象不直接作为表。见[规范](docs/14-HTML-AND-DATA-CONTRACT.md)。
