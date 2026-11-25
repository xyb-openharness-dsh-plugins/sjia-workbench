# 小幼宝 SjiaPal · 临床参考数据与试验快照说明（CLINICAL-DATA）

> **诚实声明**：**0 患者访谈 / 0 临床审核**。本工作台所含医学分类参考、Ravelli 2016 MAS 分类标准口径与临床试验快照仅用于患儿家庭信息整理与复诊准备，**所有临床试验登记状态未核实，不代表入组资格，请以官方登记页及主治医生评估为准**。完整临床规格同步见 [CLINICAL_SPEC.md](file:///Users/qinxiaoqiang/Downloads/sjia-workbench/docs/CLINICAL_SPEC.md)。

## 1. 临床参考规范清单

| 机构 | 文件名 | 版本 / 年份 | 原件获取状态 | 本台用途与边界 |
|---|---|---|---|---|
| ACR（美国风湿病学会） | 2021 American College of Rheumatology Guideline for the Treatment of JIA: Oligoarthritis, TMJ Arthritis, and Systemic JIA | 2021（2022 发表，PMID: 35233993） | **未取得原件**（据 PubMed 公开文献摘要） | 梳理无 MAS 与合并 MAS 的 sJIA 治疗记录分类（IL-1/IL-6 生物制剂、短期糖皮质激素桥接与阶梯减停），不引用未核实条文，不给处方建议 |
| PRINTO / EULAR / ACR | 2016 Classification Criteria for Macrophage Activation Syndrome Complicating Systemic JIA（Ravelli A et al.） | 2016（PMID: 26861175） | **未取得原件**（据 PubMed 公开文献摘要） | 对齐血清铁蛋白（`> 684 ng/mL`）、血小板（`≤ 181 ×10⁹/L`）、AST（`> 48 U/L`）、甘油三酯（`> 156 mg/dL`）与纤维蛋白原（`≤ 3.60 g/L`）参考阈值说明，本台不做自动 MAS 诊断 |
| EULAR / PReS | EULAR/PReS recommendations for the diagnosis and management of Still's disease (sJIA and AOSD) | 2024（PMID: 39317417） | **未取得原件**（据 PubMed 公开文献摘要） | 指导将 Still 病连续谱、达标治疗（JADAS 离散评分与无激素缓解）及 sJIA 相关肺病（sJIA-LD：杵状指、脉氧、HRCT）纳入专护记录 |
| 中国医师协会儿科医师分会风湿免疫学组 | 《全身型幼年特发性关节炎诊断与治疗中国专家共识（2023年版）》 | 2023 年版（《中国实用儿科杂志》第38卷第5期） | **未取得原件**（据公开学术摘要） | 对齐国内儿科初诊骨髓穿刺鉴别白血病/感染、托珠单抗“无热/正常 CRP”隐匿感染监测及减毒活疫苗禁忌口径 |
| ClinicalTrials.gov | API v2 真实检索快照（`research/sjia/` 与 `data/trials.json`） | 快照日期 `2026-11-25` | **已取得真实 API 快照** | 支撑本台离线临床试验检索（实测 72 条，含中国中心 9 条）、三要素+`.tc-score` 评分方块对照与收藏 |

## 2. 4 组 8 项核心指标参考口径（仅供记录对照，不作诊断依据）

| 组别 | 指标代码 | 指标名称 | 单位 | 渲染形态 | 参考口径说明（以各医院儿科检验单为准） |
|---|---|---|---|---|---|
| MAS 铁蛋白与肝酶预警组 | `FERRITIN` | 血清铁蛋白（Ferritin） | `ng/mL` | 连续折线 | 儿童常见参考 `15 – 150 ng/mL`；Ravelli 2016 MAS 必备主门禁为 `> 684 ng/mL`，短期内成倍陡升（如 `> 3,000–10,000 ng/mL`）需立即就医排查 MAS |
| MAS 铁蛋白与肝酶预警组 | `AST` | 天门冬氨酸氨基转移酶（AST） | `U/L` | 连续折线 | 儿童常见参考 `10 – 40 U/L`；Ravelli 2016 MAS 次要标准阈值为 `> 48 U/L`，同时反映生物制剂或甲氨蝶呤相关肝酶波动 |
| MAS 消耗性血象与凝血反常组 | `PLATELET` | 血小板计数（Platelet） | `×10⁹/L` | 连续折线 | 儿童常见参考 `150 – 400 ×10⁹/L`；活动期 sJIA 常反应性升高，若发热未控而血小板从高位陡降或 `≤ 181 ×10⁹/L`（Ravelli 阈值）属反常消耗警报 |
| MAS 消耗性血象与凝血反常组 | `FIBRINOGEN` | 血浆纤维蛋白原（Fibrinogen） | `g/L` | 连续折线 | 常见参考 `2.00 – 4.00 g/L`；活动期 sJIA 常升高，若反常跌至 `≤ 3.60 g/L`（`≤ 360 mg/dL`，Ravelli 阈值）伴血沉反常减慢需高度警惕纤溶消耗与 MAS |
| 全身炎症反应与热型追踪组 | `CRP` | C 反应蛋白（CRP） | `mg/L` | 连续折线 | 常见参考 `0.0 – 8.0 mg/L`；**重要提示**：使用托珠单抗（抗 IL-6R）期间 CRP 合成受阻，并发感染或 MAS 时 CRP 可完全正常 |
| 全身炎症反应与热型追踪组 | `MAX_TEMP` | 每日最高体温 | `°C` | 连续折线 | 正常参考 `36.0 – 37.3 °C`；典型 sJIA 为每日骤升骤降 `≥ 39.0 °C` 弛张热，若突变为全天持续不退稽留高热伴精神差需立即急诊排查 MAS |
| 激素减停与关节活动度评估组 | `STEROID_DOSE` | 全身糖皮质激素日剂量（泼尼松等效） | `mg/d` | 连续折线 | 达标停药理想值 `0.0 mg/d`（`4 mg 甲泼尼龙 = 5 mg 泼尼松`）；记录阶梯减量轨迹，**严禁自行骤停**以防肾上腺危象与 MAS 反跳 |
| 激素减停与关节活动度评估组 | `JADAS_SCORE` | 幼年关节炎疾病活动度评分（JADAS-10） | `分` | **离散圆点（无连线）** | 复合量表范围 `0 – 40 分`，临床非活动期（CID）参考 `≤ 1.0 分`；因属门诊阶段性离散评估，在一图秀中严格以离散点绘制 |

## 3. 临床试验快照实测统计（2026-11-25）

通过 `node scripts/fetch-sjia-trials-2026.mjs` 从 ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）实测拉取，于入库阶段 100% 剔除健康受试者研究（`healthyVolunteers === true`）与预防性疫苗研究，并经 `node scripts/check-trial-snapshot.mjs .` 校验通过（`CHECK .../research/sjia: records=72/72 sourceStatuses=5` → `PASS snapshot consistency: 1 snapshot(s)`）：

- **快照日期**：`2026-11-25`（拉取时间 UTC：`2026-11-25T12:47:39.617Z`）
- **去重并过滤后总条数**：**72 条**（JSONL、SQLite 与 `data/trials.json` 均为 72 条，5 条检索式状态均 `ok`）
- **研究类型分布**：干预性研究（`INTERVENTIONAL`）49 条、观察性研究（`OBSERVATIONAL`）23 条
- **招募状态分布**：`COMPLETED` 32 条、`RECRUITING` 13 条、`UNKNOWN` 8 条、`ACTIVE_NOT_RECRUITING` 6 条、`TERMINATED` 6 条、`NOT_YET_RECRUITING` 5 条、`WITHDRAWN` 2 条
- **中国/港澳台中心参与**：**9 条**含中国研究中心（`China` / `Hong Kong` / `Taiwan`）
- **健康受试者/预防性疫苗排除**：快照入库阶段已过滤为 0 条，匹配引擎（`lib/trial-match.js`）同时对健康人群与预防性疫苗研究执行硬性排除（`pct: 0, tier: '硬性条件不满足'`）

### 3.1 五组检索式命中明细

| `source_id` | 检索条件（`query.cond`） | API `totalCount` | 本次拉取 | 状态 |
|---|---|---:|---:|---|
| `ctgov-sjia` | `Systemic Juvenile Idiopathic Arthritis` | 94 | 60 | `ok` |
| `ctgov-mas` | `Macrophage Activation Syndrome` | 30 | 30 | `ok` |
| `ctgov-stills` | `Still Disease` | 142 | 50 | `ok` |
| `ctgov-aosd` | `Adult-Onset Still Disease` | 27 | 27 | `ok` |
| `ctgov-sjia-ld` | `Systemic Juvenile Idiopathic Arthritis Lung Disease` | 11 | 11 | `ok` |

### 3.2 快照产物与完整性校验

- `data/trials.json`（72 条真实试验，供工作台直接读取）
- `research/sjia/trials.jsonl`（SHA-256: `935074e63f33bb7836b46af1df965db5d0747913f584f8ef8cb3e64359a29193`）
- `research/sjia/trials.sqlite`（SHA-256: `a5ce4e764012985a95b1c29b008e45185955cda50382d6c6212913276f6bd2ab`）
- `research/sjia/manifest.json`
- `research/sjia/SUMMARY.md`
- `research/trials-snapshot.json`

## 4. 刷新与过期策略

- 建议每 30–90 天重新运行 `node scripts/fetch-sjia-trials-2026.mjs` 与 `node scripts/check-trial-snapshot.mjs .` 刷新快照；
- 超过 90 天未刷新时，界面在「临床试验」与「设置 · 临床参考数据包」中温和提示快照日期已较久，建议点击官方 ClinicalTrials.gov 链接核对最新招募状态。
