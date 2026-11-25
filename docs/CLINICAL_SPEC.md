# 小幼宝 SjiaPal · 全身型幼年特发性关节炎工作台 临床与数据规范（CLINICAL_SPEC v0.1.0）

> **诚实声明与边界原则**：
> - **0 患者访谈 / 0 临床审核**：本文档中所有患儿与家庭旅程、指标参考区间、Ravelli 2016 巨噬细胞活化综合征（MAS）预警口径、sJIA 相关肺病（sJIA-LD）筛查规范、治疗路径、安全红线与 22 节病种百科均基于公开临床指南（ACR 2021 sJIA & MAS 临床实践指南、PRINTO/EULAR/ACR 2016 Ravelli MAS 分类标准、EULAR/PReS 2024 Still 病诊疗推荐意见、中国医师协会儿科医师分会《全身型幼年特发性关节炎诊断与治疗中国专家共识（2023年版）》）及 ClinicalTrials.gov API v2 真实快照整理，尚未经过患儿家长访谈或儿科风湿免疫专科专家逐条审核。
> - **原话照录，绝不替代临床决策**：工作台仅作病历归档、化验与体温纵向趋势对照及复诊沟通提纲准备，不自动给出疾病或 MAS 诊断、不自动做 JADAS 疾病活动度判定、不建议自行启停生物制剂或增减糖皮质激素、不替代急诊抢救（120/儿科急诊/PICU）、不宣称临床试验入组资格。

---

## 1. 疾病背景与权威临床指南参考体系

全身型幼年特发性关节炎（Systemic Juvenile Idiopathic Arthritis, **sJIA**；旧称全身起病型幼年类风湿关节炎 / 儿童 Still 病；**国家第二批罕见病目录第 74 号 [罕见病 #74] / 国家罕见病目录合并总序 #436**；Orphanet 编码 **ORPHA:85414**，ICD-10 `M08.2`）是幼年特发性关节炎（JIA）中最具独特性与凶险潜能的亚型，约占全部 JIA 的 10%–20%。不同于以适应性自身免疫为主的少关节型或多关节型 JIA，sJIA 本质上属于由固有免疫过度活化及促炎细胞因子风暴（核心驱动因子为 **IL-1、IL-6、IL-18、S100 钙卫蛋白**，而在继发巨噬细胞活化综合征 MAS 时转为 **IFN-γ / CXCL9-10** 瀑布级联）驱动的**多基因自身炎症性疾病（Autoinflammatory disease）**，2024 年 EULAR/PReS 指南正式确立其与成人起病型 Still 病（AOSD）同属连续疾病谱系（统称 **Still's disease**）。

临床上，约 10% 的 sJIA 患儿会发生显性**巨噬细胞活化综合征（Macrophage Activation Syndrome, MAS，属继发性噬血细胞性淋巴组织细胞增多症 sHLH）**，另有 30%–40% 存在亚临床/隐匿性 MAS；近年来，重度且高病死率的 **sJIA 相关肺病（sJIA-LD，表现为肺泡蛋白沉积症 PAP、内源性脂质性肺炎、间质性肺病 ILD 伴肺动脉高压）** 更成为全球儿科风湿免疫学界的监测重中之重。

### 1.1 核心指南、分类标准与共识清单

| 机构 / 组织 | 指南 / 分类标准名称 | 版本 / 年份 | 核心临床覆盖域 | 官方 / 公开权威 URL |
|---|---|---|---|---|
| **ACR（美国风湿病学会）** | *2021 American College of Rheumatology Guideline for the Treatment of Juvenile Idiopathic Arthritis: Therapeutic Approaches for Oligoarthritis, Temporomandibular Joint Arthritis, and Systemic Juvenile Idiopathic Arthritis*（Onel KB et al., *Arthritis & Rheumatology*） | 2021 / 2022 发表（PMID: 35233993） | 无 MAS 与合并 MAS 的 sJIA 一线生物制剂（IL-1 / IL-6 抑制剂优先）、避免长期单用口服糖皮质激素、达到临床非活动期（CID）后的先减停激素再缓减生物制剂阶梯策略 | `https://pubmed.ncbi.nlm.nih.gov/35233993/` |
| **PRINTO / EULAR / ACR** | *2016 Classification Criteria for Macrophage Activation Syndrome Complicating Systemic Juvenile Idiopathic Arthritis*（Ravelli A et al., *Arthritis & Rheumatology* / *Ann Rheum Dis*） | 2016 国际金标准（PMID: 26861175） | **Ravelli 2016 MAS 分类标准**：已知或疑似 sJIA 发热患儿，满足**血清铁蛋白 `> 684 ng/mL`**，且同时满足以下 4 项中至少 2 项：**血小板 `≤ 181 ×10⁹/L`**、**AST `> 48 U/L`**、**甘油三酯 `> 156 mg/dL`（`> 1.76 mmol/L`）**、**纤维蛋白原 `≤ 360 mg/dL`（`≤ 3.6 g/L`）** | `https://pubmed.ncbi.nlm.nih.gov/26861175/` |
| **EULAR / PReS（欧洲抗风湿病联盟 / 欧洲儿科风湿病学会）** | *EULAR/PReS recommendations for the diagnosis and management of Still's disease, comprising systemic juvenile idiopathic arthritis and adult-onset Still's disease*（Fautrel B et al., *Annals of the Rheumatic Diseases*） | 2024 最新版（PMID: 39317417） | 将 sJIA 与 AOSD 统一为 Still 病连续谱；诊断不再硬性要求起病即有关节炎；强调早期启动 IL-1/IL-6 生物制剂实现无激素缓解（T2T）；首次将 **sJIA-LD 肺病**筛查（杵状指、脉氧、HRCT）与 T 细胞靶向免疫抑制及难治性 MAS 抗 IFN-γ（Emapalumab）纳入正式指南 | `https://pubmed.ncbi.nlm.nih.gov/39317417/` |
| **sJIA-LD 国际多中心研究组** | *Systemic Juvenile Idiopathic Arthritis-Associated Lung Disease: Characterization and Risk Factors*（Schulert GS et al.）& *Emergent high fatality lung disease in systemic juvenile arthritis*（Saper VE et al.） | 2019 奠基文献（PMID: 31379071 / 31562126） | 揭示 sJIA-LD 高危因素（**`< 2 岁` 起病、既往反复 MAS、21-三体、`HLA-DRB1*15` 等位基因、生物制剂嗜酸粒细胞增多/DRESS 样超敏反应、高血清 IL-18**）及典型体征（**急性指趾杵状变、无症状低氧血症、HRCT 铺路石征/胸膜下间隔增厚**） | `https://pubmed.ncbi.nlm.nih.gov/31379071/`<br>`https://pubmed.ncbi.nlm.nih.gov/31562126/` |
| **ILAR / PRINTO** | *International League of Associations for Rheumatology (ILAR) Classification of Juvenile Idiopathic Arthritis*（Petty RE et al.）& PRINTO 新分类提案（Martini A et al.） | 2001 Edmonton 修订版 / 2019 PRINTO 提案 | 16 岁前起病、发热持续 ≥2 周（至少连续 3 天记录每日弛张热）伴关节炎及至少 1 项全身特征（一过性红斑皮疹、全身淋巴结大、肝脾大、浆膜炎）；PRINTO 新标准弱化早期关节炎硬门槛以防漏诊早发全身炎症期 | `https://pubmed.ncbi.nlm.nih.gov/14872053/`<br>`https://pubmed.ncbi.nlm.nih.gov/30479338/` |
| **中国医师协会儿科医师分会风湿免疫学组** | 《全身型幼年特发性关节炎诊断与治疗中国专家共识（2023年版）》（《中国实用儿科杂志》2023年第38卷第5期；2019首版更新） | 2023 中国现行共识 | 中国儿童 sJIA 诊断与鉴别诊断（严格骨穿排除急性白血病/神经母细胞瘤/淋巴瘤及败血症/川崎病/EBV 感染）、托珠单抗与 IL-1 抑制剂本土应用规范、糖皮质激素减量节奏、MAS 抢救与儿科向成人风湿科过渡随访 | `https://www.orpha.net/en/disease/detail/85414` |

---

## 2. 患儿与家庭档案数据模型（Patient / Family Profile Schema）

工作台面向 **0–16 岁起病的 sJIA 患儿家庭及青少年延续随访患者**，完整记录起病年龄、临床病程表型、全身与关节受累特征、IL-1/IL-6 生物制剂与激素暴露史、既往 MAS 发作史及 sJIA-LD 肺病筛查状态（**仅照录主治医生病历与出院小结原话，不做自动临床分型或诊断判定**）：

### 2.1 核心档案字段结构（`subjects` + `sjia_clinical_profile`）

| 字段分类 | 字段键名 (`key`) | 中文名称 | 枚举 / 数据格式示例 | 临床意义与规范说明 |
|---|---|---|---|---|
| **起病年龄** | `onset_age_years` | 儿科首次起病年龄 | 数值/文本（如 `1.8 岁 [幼儿期起病 <2岁重点关注]`、`4.5 岁`、`9.0 岁`） | 常见高峰 2–5 岁；**`< 2 岁` 婴幼儿期起病**是发生重度 MAS、生物制剂超敏反应及 **sJIA-LD 肺病**的独立高关注临床背景，需加密筛查脉氧与肺部体征 |
| **临床病程表型** | `clinical_phenotype` | 临床病程分型（医生原话） | `单相型 (Monocyclic · 治疗后持续缓解)` / `多相复发型 (Polycyclic · 缓解与全身复发交替)` / `持续活动型 (Persistent · 全身炎症或慢性侵蚀性多关节炎迁延)` / `初诊观察期 (病程待定)` | - **单相型**（约 40%）：经早期生物制剂治疗后炎症消退并在 1–2 年内实现无药缓解<br>- **多相型**（约 10%–15%）：缓解数月或数年后常因呼吸道感染诱发再次发热皮疹发作<br>- **持续型**（约 45%–50%）：慢性炎症持续 >6–12 个月，部分全身热退后转为顽固破坏性多关节炎（累及髋、腕、颈椎、颞下颌关节 TMJ） |
| **起病全身与关节特征** | `systemic_features` | 起病核心临床表现组合 | 多选标签：`每日弛张高热 (≥39°C)`、`随热出没鲑鱼红皮疹 (Koebner征)`、`对称性多关节炎/关节痛`、`心包炎/胸膜炎 (浆膜炎)`、`肝脾肿大`、`全身淋巴结肿大`、`髋关节/颈椎/颞下颌关节受累` | 辅助复诊时回顾起病基线及感染/血液肿瘤（骨髓穿刺细胞学）已排查记录 |
| **IL-1 / IL-6 生物制剂与靶向史** | `biologic_history` | 生物制剂与靶向药暴露史 | `托珠单抗 (Tocilizumab · IL-6R)` / `阿那白滞素 (Anakinra · IL-1Ra)` / `卡那单抗 (Canakinumab · IL-1β)` / `依马利尤单抗 (Emapalumab · IFN-γ)` / `JAK抑制剂 (巴瑞替尼/托法替布/芦可替尼)` / `未使用生物制剂` + 输液/注射反应备注 | 决定随访化验解读红线：**使用托珠单抗期间 CRP 与发热可能被药理屏蔽（假阴性）**；若对托珠单抗/阿那白滞素出现反复输液反应或嗜酸性粒细胞升高伴顽固皮疹，需请医生排查 DRESS 样超敏与 sJIA-LD |
| **既往 MAS 发作史** | `prior_mas_history` | 既往巨噬细胞活化综合征（MAS）病史 | `无既往 MAS 发作` / `既往确诊 1 次 MAS (已缓解，记录峰值铁蛋白与诱因)` / `反复发作性 MAS (≥2 次，重点防范感染/减药诱发)` / `曾有亚临床/隐匿性 MAS 倾向` | 既往发生过 MAS 的患儿再次遇到病毒感染（EBV、流感等）或快速减停激素/生物制剂时极易复发，也是 sJIA-LD 的核心高关联人群 |
| **sJIA-LD 肺病筛查状态** | `sjia_ld_status` | sJIA 相关肺病（sJIA-LD）筛查状态 | `筛查未见异常 (无杵状指 · 静息/睡眠 SpO₂ ≥98%)` / `高关注筛查期 (<2岁起病/既往MAS/HLA-DRB1*15，定期查脉氧与HRCT)` / `已确诊或疑似 sJIA-LD (间质性肺病/PAP/肺动脉高压专案随访)` | 提醒家长与团队每次洗澡/剪指甲时观察指（趾）甲床角度（排查**急性杵状指**），并用儿童指夹血氧仪记录静息与睡眠 SpO₂ |
| **免疫遗传与骨穿鉴别原话** | `genetics_marrow_note` | 骨髓象及免疫遗传检测原话（可选） | 如 `骨穿排除白血病/神经母细胞瘤；PRF1/UNC13D 原发性HLH基因阴性`、`HLA-DRB1*15:01 阳性 (医生嘱关注肺部与药物皮疹)` | 记录初诊排除恶性血液肿瘤及原发性噬血细胞综合征（pHLH）的医生书面原话 |
| **感染筛查与疫苗禁忌状态** | `vaccine_infection_status` | 潜伏感染与活疫苗禁忌状态 | `T-SPOT/PPD 结核及乙肝筛查阴性 · 生物制剂期禁打减毒活疫苗` / `潜伏结核预防性抗痨管理中` | 强提醒儿童保健门诊接种前核对：**使用 IL-1/IL-6 生物制剂、JAKi、环孢素或中高剂量激素期间严禁接种麻腮风、水痘、卡介苗等减毒活疫苗** |

### 2.2 预置 A / B 双演示档案（Demo Profiles）

1. **档案 A（乐乐 · 6 岁男童 · 4 岁起病持续型 sJIA · 既往 1 次确诊 MAS 抢救缓解后卡那单抗维持与激素减停期）**：
   - **患儿背景**：4 岁起病，首发每日午后至傍晚骤升至 `39.8 °C` 的弛张高热、热起疹出热退疹消的鲑鱼粉色斑丘疹、双腕与双膝踝关节肿痛伴少量心包积液；骨髓穿刺排除急性白血病与神经母细胞瘤后确诊 sJIA。
   - **既往 MAS 惊险历程**：起病第 5 个月合并甲型流感病毒感染后弛张热突变为全天持续不退高热伴精神萎靡，复查血清铁蛋白（`FERRITIN`）由 `620 ng/mL` 飙升至 `14,800 ng/mL`，血小板（`PLATELET`）由 `460 ×10⁹/L` 骤降至 `92 ×10⁹/L`，纤维蛋白原（`FIBRINOGEN`）由 `4.80 g/L` 反常跌至 `1.85 g/L`，`AST` 升至 `186 U/L`，甘油三酯 `248 mg/dL`（完全符合 Ravelli 2016 MAS 标准）。经儿科风湿免疫科予大剂量甲泼尼龙静脉冲击（`20 mg/kg/d × 3 天`）+ 环孢素 A + 白介素-1 受体拮抗剂 **阿那白滞素（Anakinra）** 紧急阻断细胞因子风暴后缓解。
   - **当前治疗与随访**：病情稳定后桥接转换为长效抗 IL-1β 单抗 **卡那单抗（Canakinumab / Ilaris）4 mg/kg 每 4 周皮下注射**，口服醋酸泼尼松已由高峰期 `30 mg/d` 阶梯递减至 `2.5 mg/d`（拟评估停激素）；最近一次复查 `FERRITIN` `168 ng/mL`、`PLATELET` `295 ×10⁹/L`、`FIBRINOGEN` `3.12 g/L`、`AST` `26 U/L`、`CRP` `1.8 mg/L`、`MAX_TEMP` `36.7 °C`、`JADAS_SCORE` `1.5 分`；无杵状指，居家指脉氧 SpO₂ `99%`。
2. **档案 B（朵朵 · 11 岁女童 · 1.8 岁幼儿起病多相转持续多关节型 sJIA · 托珠单抗 q2w + MTX 联合随访与 sJIA-LD 重点筛查）**：
   - **患儿背景**：`1.8 岁`（`< 2 岁` 幼儿期）起病，病程呈多相复发后转为慢性多关节受累（累及双腕、双髋及右侧颞下颌关节 TMJ）；既往外院基因检测报告原话记载携带 `HLA-DRB1*15:01` 等位基因，属于指南建议常规筛查 **sJIA-LD 肺病**的重点随访患儿。
   - **当前治疗与监测难点**：目前接受抗 IL-6 受体单抗 **托珠单抗（Tocilizumab / 雅美罗）8 mg/kg 每 2 周静脉输注** 联合 **甲氨蝶呤（MTX）10 mg qw 口服（次日叶酸 5 mg）**，口服泼尼松 `5.0 mg/d`。因托珠单抗直接阻断 IL-6 信号，朵朵的 `CRP` 长期维持在 `< 1.0 mg/L` 且轻度感染时往往不发热；随访团队与家长重点通过工作台紧盯 `FERRITIN`（近期小幅升至 `420 ng/mL`）、`PLATELET`（`210 ×10⁹/L`）、`FIBRINOGEN`（`2.65 g/L`）与 `AST`（`38 U/L`）四项不受 CRP 假阴性掩盖的指标斜率，同时追踪 `JADAS_SCORE`（`6.0 分`）及每月指端照片与静息/睡眠 SpO₂（`97%–98%`）排查 sJIA-LD。

---

## 3. 4 组 × 8 项核心指标体系（Normal Ranges, Ravelli 2016 MAS Thresholds & Clinical Interpretation）

工作台严格围绕 sJIA 与 MAS 的四大临床监测核心轴（**高炎症与细胞溶解轴**、**MAS 反常消耗性凝血与血象悖论轴**、**全身炎症与热型追踪轴**、**糖皮质激素负荷与关节达标治疗轴**）配置 **4 组 8 项核心指标**，完整支撑 194px 定高 3D 翻转指标卡与 5 刻度归一化「一图秀」（其中 **`JADAS_SCORE` 为离散评分指标，在一图秀中严格渲染为离散圆点无连线**）：

| 组别 | 指标代码 (`key`) | 指标名称 | 标准单位 | 常见正常参考区间（以各院儿科检验单为准） | 关键临床关注阈值 / Ravelli 2016 MAS 预警线 | 临床意义与复诊解读口径（仅作信息整理，不作自动诊断） |
|---|---|---|---|---|---|---|
| **第一组：MAS 铁蛋白与肝酶预警组（细胞因子风暴轴）** | `FERRITIN` | **血清铁蛋白（Serum Ferritin）** | `ng/mL` | 儿童常见参考 `15.0 – 150.0 ng/mL` | - **Ravelli 2016 MAS 必备主门禁：`> 684 ng/mL`**（发热 sJIA 患儿进入 MAS 评估的首要条件）<br>- **`> 3,000 – 10,000 ng/mL`** 或数日内成倍陡升：强烈提示急性暴发性巨噬细胞活化综合征（MAS）；计算 **铁蛋白(ng/mL) / 血沉ESR(mm/h) 比值 `> 21.5`（或 `> 80`）** 有助于区分活动性 sJIA 与早期 MAS | 活化巨噬细胞大量分泌铁蛋白，是 sJIA 疾病活动度监测与 MAS 早期识别**最敏感的第一哨兵指标**。即使在使用托珠单抗导致 CRP 正常时，铁蛋白陡升依然能揭示隐匿性 MAS 苗头。 |
| **第一组：MAS 铁蛋白与肝酶预警组（细胞因子风暴轴）** | `AST` | **天门冬氨酸氨基转移酶 / 谷草转氨酶（AST）** | `U/L` | 儿童常见参考 `10.0 – 40.0 U/L` | - **Ravelli 2016 MAS 次要阈值：`> 48 U/L`**（4 项次要标准之一）<br>- **`> 3× ULN（> 120 U/L）`**：提示显著肝细胞损伤/噬血浸润或生物制剂（托珠单抗/阿那白滞素）、甲氨蝶呤（MTX）药物性肝损伤，需及时复诊评估 | 兼顾**急性 MAS 早期肝受累/细胞溶解预警**（AST 往往比 ALT 更早反映 MAS 组织损伤与乳酸脱氢酶 LDH 同步升高）与长期抗风湿生物制剂/MTX 肝安全性监测。 |
| **第二组：MAS 消耗性血象与凝血反常预警组（“越重越低”悖论轴）** | `PLATELET` | **血小板计数（Platelet Count, PLT）** | `×10⁹/L` | 儿童常见参考 `150 – 400 ×10⁹/L` | - **Ravelli 2016 MAS 次要阈值：`≤ 181 ×10⁹/L`**（注意：虽仍在常规检验单“正常范围”内，但对活动期 sJIA 已属异常偏低！）<br>- **斜率暴跌警示**：普通活动期 sJIA 因 IL-6 刺激血小板常高达 `450–800 ×10⁹/L`；若**血小板在短期内从高位断崖式腰斩（如从 600 掉到 200）**，即使尚未跌破 150，也是早期 MAS 的极高危反常信号！ | 理解 sJIA 家属最容易误判的**“假性好转悖论”**：发热未退、铁蛋白升高时，血小板从超标回落到“正常偏低（≤181）”绝不是炎症缓解，而是骨髓巨噬细胞吞噬血细胞与血管内消耗的警报！ |
| **第二组：MAS 消耗性血象与凝血反常预警组（“越重越低”悖论轴）** | `FIBRINOGEN` | **血浆纤维蛋白原（Fibrinogen, FIB）** | `g/L` | 常见参考 `2.00 – 4.00 g/L`<br>（即 `200 – 400 mg/dL`） | - **Ravelli 2016 MAS 次要阈值：`≤ 3.60 g/L`（`≤ 360 mg/dL`）**<br>- **`< 1.50 g/L`**：重度低纤维蛋白原血症，面临弥散性血管内凝血（DIC）与内脏/颅内出血高风险（注：Ravelli 第 4 项次要标准为**空腹甘油三酯 `> 156 mg/dL` [`> 1.76 mmol/L`]**，可在卡片背面与化验备注同步核对） | 第二个经典**“反常下降悖论”**：普通 sJIA 活动期纤维蛋白原多升高至 `4.5–7.0 g/L` 且血沉（ESR）显著加快；一旦发生 MAS，纤溶亢进与肝合成受损使纤维蛋白原迅速跌至 `≤ 3.60 g/L`，同时导致**血沉（ESR）反常急剧下降**！ |
| **第三组：全身自身炎症反应与热型追踪组** | `CRP` | **C 反应蛋白（C-Reactive Protein）** | `mg/L` | 常见参考 `0.0 – 8.0 mg/L`<br>（部分实验室 `< 5.0 mg/L`） | - **`> 10 – 30 mg/L`**：全身炎症活动<br>- **`> 100 mg/L`**：剧烈急性时相反应（需结合降钙素原 PCT 与血培养鉴别严重细菌败血症）<br>- **【托珠单抗药理屏蔽特别警示】**：使用托珠单抗（抗 IL-6R）期间，肝脏 CRP 合成被直接阻断，**发生重症肺炎、败血症或急性 MAS 时 CRP 可完全正常（`< 1 mg/L`）**！ | 未用抗 IL-6 治疗时，CRP 是评估 sJIA 全身炎症控制与激素/IL-1 制剂疗效的灵敏指标；启用托珠单抗后必须结合铁蛋白、血小板、纤维蛋白原与临床体征综合判断，绝不可单看 CRP 掉以轻心。 |
| **第三组：全身自身炎症反应与热型追踪组** | `MAX_TEMP` | **每日最高体温（Daily Peak Temperature）** | `°C` | 正常参考 `36.0 – 37.3 °C` | - **典型 sJIA 弛张热**：每日 1–2 次高峰 **`≥ 39.0 °C`**（常伴寒战与一过性鲑鱼粉皮疹，热退后降至 `≤ 37.0 °C` 且患儿玩耍如常）<br>- **【MAS 热型转变红旗】**：若原有的“峰谷分明”间歇弛张热突然变成**全天持续不退的稽留高热（`> 38.5–39.5 °C` 终日不退）**伴烦躁、嗜睡、瘀点或肝脾急剧增大，须立即急诊排查 MAS！ | 居家热型曲线是区分典型 sJIA 活动与急性 MAS 转化的第一手临床资料。注：使用托珠单抗、阿那白滞素或大剂量激素期间，发热峰值可能被压平，需警惕“无高热型感染/MAS”。 |
| **第四组：激素减停负荷与关节达标治疗组（T2T 轴）** | `STEROID_DOSE` | **全身糖皮质激素日剂量（泼尼松等效剂量）** | `mg/d` | 达标停药理想值 `0.0 mg/d` | - **`> 0.5 – 1.0 mg/kg/d`（或 `≥ 15–20 mg/d`）**：中高剂量全身激素暴露期，需严防消化道黏膜损伤、高血压、高血糖、眼压升高与严重感染<br>- **长期维持 `> 0.2 mg/kg/d`**：显著抑制儿童线性身高生长并增加椎体压缩骨折与股骨头坏死风险<br>- **【严禁自行骤停红线】**：连续用药 `> 2 周` 后下丘脑-垂体-肾上腺轴受抑，自行断药可诱发**肾上腺皮质危象与暴发性 MAS**！ | 统一折算为口服泼尼松等效剂量（`4 mg 甲泼尼龙 [美卓乐] = 5 mg 泼尼松 [强的松]`）。在「一图秀」中与生物制剂泳道叠加，直观见证“生物制剂护航下激素平稳阶梯减停至零”的达标治疗（Treat-to-Target）全过程。 |
| **第四组：激素减停负荷与关节达标治疗组（T2T 轴）** | `JADAS_SCORE` | **幼年关节炎疾病活动度评分（JADAS-10 / sJADAS · 离散型）** | `分` | 临床非活动期（CID）参考 `0.0 – 1.0 分`<br>（JADAS-10 总分范围 `0 – 40 分`） | - **`≤ 1.0 分`**：临床非活动期（Clinically Inactive Disease, CID）参考截断值<br>- **`1.1 – 3.8 分`**：低疾病活动度（LDA）<br>- **`> 3.8 分`**（多关节型 `> 8.5–10.5 分`）：中重度关节与全身疾病活动度<br>- **【图表渲染硬规范】**：属于门诊阶段性复合量表评分（**discrete 离散指标**），在一图秀中**仅渲染离散圆点，严禁连成平滑曲线**！ | 汇总医生全局评估（0–10）+ 家长/患儿全局评估（0–10）+ 活动性受累关节数（上限 10 个）+ 归一化炎症指标（0–10）（sJADAS 另含全身症状维度），是评估慢性关节炎控制与讨论生物制剂减量间隔的核心客观量表。 |

### 3.1 Ravelli 2016 PRINTO/EULAR/ACR sJIA 合并 MAS 分类标准速查表（工作台专护核心依据）

> **适用前提**：已知或高度疑似全身型幼年特发性关节炎（sJIA）的**发热**患儿，若同时满足以下 **A + B**，即符合 2016 国际分类标准定义的巨噬细胞活化综合征（MAS）（*Ravelli A et al., Arthritis Rheumatol 2016;68:566-576*，灵敏度 0.73，特异度 0.99）：
> - **A. 必备主条件**：**血清铁蛋白（Ferritin）`> 684 ng/mL`**
> - **B. 次要实验室条件（以下 4 项中满足 `≥ 2 项`）**：
>   1. **血小板计数（Platelet count）`≤ 181 ×10⁹/L`**
>   2. **天门冬氨酸氨基转移酶（AST）`> 48 U/L`**
>   3. **甘油三酯（Triglycerides）`> 156 mg/dL`**（即 **`> 1.76 mmol/L`**）
>   4. **纤维蛋白原（Fibrinogen）`≤ 360 mg/dL`**（即 **`≤ 3.60 g/L`**）
>
> **临床边界特别说明（必须在界面显著呈现）**：
> 1. 工作台仅对上述 5 项实验室数值做客观记录与指南阈值原话对照，**绝不自动弹窗下达“确诊 MAS”或“排除 MAS”诊断**；
> 2. 正在使用 **托珠单抗（Tocilizumab）** 或 **卡那单抗（Canakinumab）** 的患儿发生 MAS 时，**可能不发热，且铁蛋白峰值有时低于未用生物制剂者（甚至血小板/纤维蛋白原更早下降）**，任何异常下降趋势均须第一时间由儿科风湿免疫专科医生急诊研判！

---

## 4. 治疗路径与专科安全红线（Treatment Pathways & Safety Rules）

### 4.1 三大最高优先级临床安全铁律（CRITICAL SAFETY RULES）

> **【红线一：MAS 早期“反常下降”识别与急诊直通铁律】**
> - 当 sJIA 患儿出现：①弛张热突变为**持续不退稽留高热**（或精神萎靡、嗜睡、烦躁、头痛抽搐等中枢神经症状、皮肤黏膜瘀点瘀斑、肝脾短期迅速肿大）；②化验单出现**血清铁蛋白陡升（`> 684 ng/mL` 乃至数千上万）**，同时原本升高的**血小板、纤维蛋白原、白细胞或血沉（ESR）出现“反常下降”**（如血小板 `≤ 181 ×10⁹/L`、纤维蛋白原 `≤ 3.60 g/L`、AST `> 48 U/L`、甘油三酯 `> 156 mg/dL`）——**切勿误以为是“消炎好转”，必须立即前往具备儿科风湿免疫/PICU 抢救能力的医院急诊就诊！**
>
> **【红线二：托珠单抗（抗 IL-6R）“无热/正常 CRP”隐匿性重症感染与隐匿性 MAS 铁律】**
> - 托珠单抗直接阻断白介素-6 受体，会强效抑制下丘脑发热中枢及肝脏急性时相蛋白（CRP、SAA）合成。患儿在发生**重症肺炎、败血症、消化道穿孔或早期 MAS** 时，**体温可能不高（甚至低体温）且 CRP 完全正常（`< 1–5 mg/L`）**！家长一旦发现孩子咳嗽气促、精神差、拒食、腹痛、心率异常增快或白细胞/血小板/铁蛋白波动，必须主动告知急诊医生“孩子正在使用托珠单抗，CRP 和体温不能反映真实炎症程度”！
>
> **【红线三：sJIA-LD（高致死性相关肺病）无症状杵状指与低氧筛查铁律 + 激素禁骤停/禁活疫苗铁律】**
> - **sJIA-LD 肺病红旗**：对于 **`< 2 岁` 起病、有 MAS 病史、21-三体、携带 `HLA-DRB1*15`、血清 IL-18 极高，或使用 IL-1/IL-6 生物制剂后出现嗜酸性粒细胞升高/非典型药疹（DRESS 样表现）/输液过敏反应**的患儿，即使**无咳嗽、听诊无啰音**，也必须定期检查**指（趾）尖急性杵状变（甲床红斑饱满、Lovibond 角消失）**与**静息/睡眠指脉氧（SpO₂ `< 95%` 或较平时下降 ≥3% 立即就医查胸部 HRCT 与心脏超声肺动脉压）**。
> - **糖皮质激素严禁自行骤停**：长期口服泼尼松/甲泼尼龙必须严格遵医嘱按周/月阶梯缓减，私自停药极易诱发致命性肾上腺危象与疾病反跳性 MAS。
> - **免疫抑制期严禁接种减毒活疫苗**：使用托珠单抗、阿那白滞素、卡那单抗、依马利尤单抗、JAK 抑制剂、环孢素、甲氨蝶呤或中高剂量激素期间，**禁止接种卡介苗、麻腮风（MMR）、水痘、乙脑减毒活疫苗、口服轮状病毒等一切活疫苗**。

### 4.2 核心治疗药物、MAS 抢救方案与随访安全监测表

| 治疗类别 | 药物 / 方案名称 | 适用阶段与指南定位（ACR 2021 / EULAR-PReS 2024 / 中国共识 2023） | 常见给药方式参考（仅照录医嘱，不作推荐） | 核心不良反应与安全监测要点 |
|---|---|---|---|---|
| **IL-1 受体拮抗剂（短效重组蛋白）** | **阿那白滞素（Anakinra / Kineret）** | - **ACR 2021 新发活动性 sJIA 一线生物制剂（机会窗早期靶向治疗）**<br>- **sJIA 合并急性 MAS 一线核心靶向抢救用药**（起效快、半衰期短 4–6h，便于感染或急危重症时灵活调控） | 常规皮下注射 `2–4 mg/kg/d` QD；急性 MAS 抢救时专科常由医生评估上调剂量（甚至分次静脉/皮下给药） | - **注射部位局部红肿疼痛反应**（最常见，多在用药第 1–4 周出现后逐渐减轻，可冷敷轮换部位）<br>- **肝酶升高（AST/ALT）**：用药第 1 个月密集复查肝功，偶发重度药物性肝损伤需鉴别 MAS<br>- 中性粒细胞轻度下降、感染风险；若伴嗜酸粒细胞持续升高与顽固皮疹需排查 DRESS/sJIA-LD |
| **抗 IL-1β 单克隆抗体（长效）** | **卡那单抗（Canakinumab / Ilaris）** | 新发或难治性全身活动期 sJIA（≥2 岁，可快速实现临床非活动期 CID 并助力糖皮质激素减停） | 体重 `≥ 7.5 kg`：`4 mg/kg`（最大 `300 mg`）每 4 周皮下注射 1 次 | - 上呼吸道与全身感染监测（潜伏结核筛查）<br>- 中性粒细胞减少、血小板轻度下降、转氨酶升高<br>- **临床提醒**：临床试验与真实世界中偶见在卡那单抗治疗期仍由感染诱发 MAS（发生时发热可能减轻，需紧盯铁蛋白与血小板） |
| **抗 IL-6 受体单克隆抗体** | **托珠单抗（Tocilizumab / 雅美罗 Actemra）** | 全身症状突出及**合并显著多关节炎的活动性 sJIA** 核心生物制剂（国内儿科临床可及性最高的一线生物制剂，TENDER III 期研究验证） | - 静脉滴注（IV）：体重 `< 30 kg` 常用 `12 mg/kg` q2w；`≥ 30 kg` 常用 `8 mg/kg` q2w<br>- 皮下注射（SC）：按体重每 1–2 周给药 | - **掩盖发热与 CRP 升高**（必须通过症状、白细胞、PCT、铁蛋白与血小板识别隐匿感染与隐匿 MAS）<br>- **输液超敏反应**：尤其低龄儿第 2–5 次输注期间严密监护血压、皮疹、喘憋（反复输液反应需高度警惕 sJIA-LD！）<br>- **中性粒细胞减少、血小板减少、AST/ALT 升高、血脂（胆固醇/甘油三酯）升高**；极罕见胃肠道穿孔风险 |
| **全身糖皮质激素（桥接与阶梯减停）** | **醋酸泼尼松 / 泼尼松龙（口服）**<br>**甲泼尼龙（美卓乐口服 / 甲强龙静脉）** | - **ACR 2021 定位**：不推荐单用口服激素作为长期一线维持；仅在生物制剂尚未起效、严重全身浆膜炎（心包填塞风险）或资源受限时作短期桥接，病情控制后**优先逐步减停激素** | 口服桥接常 `0.5–1.0–2.0 mg/kg/d`（最大 `60 mg/d`），达标后按医嘱每 1–2 周缓慢阶梯下调 | - **儿童生长发育抑制（身高停滞）**、向心性肥胖（满月脸水牛背）、骨量减少/椎体压缩骨折（**全程需同步补充钙剂与维生素 D**）<br>- 高血压、高血糖、消化性溃疡（必要时护胃）、青光眼与后囊下白内障（每 6–12 个月眼科裂隙灯与眼压检查）、股骨头缺血性坏死<br>- **严禁自行骤停** |
| **急性 MAS 多模态冲击抢救方案** | **大剂量甲泼尼龙静脉冲击（IVMP）+ 环孢素 A（CsA）+ 阿那白滞素 ± 依马利尤单抗（Emapalumab）** | 确诊或高度疑似急性巨噬细胞活化综合征（MAS）住院/PICU 紧急抢救（阻断细胞因子风暴与多器官衰竭） | - **甲泼尼龙冲击**：`10–30 mg/kg/d`（最大 `1000 mg/d`）IV 连用 3–5 天后序贯减量<br>- **环孢素 A**：`2–5 mg/kg/d` 口服或静脉维持有效谷浓度<br>- **依马利尤单抗（抗 IFN-γ）**：用于大剂量激素反应不佳的难治性 MAS（`6 mg/kg` 起始后 `3 mg/kg`） | - **环孢素 A**：严密监测**血压与神经系统症状**（剧烈头痛、视觉模糊、惊厥——警惕**后部可逆性脑病综合征 PRES**！）、血肌酐/肾毒性、血镁、牙龈增生与多毛，定期复查 CsA 血药谷浓度<br>- **依马利尤单抗**：用药前必查结核（IGRA/T-SPOT）并预防带状疱疹与肺孢子菌肺炎（PJP）<br>- 同步纠正凝血障碍（补充纤维蛋白原/新鲜冰冻血浆）与电解质紊乱（低钠血症） |
| **传统改善病情抗风湿药（csDMARDs）与 JAKi** | **甲氨蝶呤（Methotrexate, MTX）**<br>**巴瑞替尼 / 托法替布 / 芦可替尼** | - **MTX**：对急性全身发热与 MAS 无效，主要用于全身炎症消退后**遗留持续性外周关节炎**的辅助治疗<br>- **JAK 抑制剂 / T 细胞免疫抑制剂（他克莫司/霉酚酸酯）**：难治性 sJIA、慢性复发 MAS 或合并 **sJIA-LD 肺病**的多学科个体化方案 | - MTX：`10–15 mg/m²` **每周仅服 1 次（qw，绝不可误作每日服用！）**，次日或隔日补充叶酸 `5 mg`<br>- JAKi：按儿童体重/临床研究医嘱给药 | - **MTX 铁律**：**每周 1 次**给药（误服每日将致严重骨髓抑制与黏膜坏死！）；每 4–8 周复查血常规与肝肾功，胃肠道恶心反应明显者可换皮下注射<br>- **JAK 抑制剂**：排查潜伏结核、乙肝与带状疱疹/EBV/CMV 病毒载量，监测血象、肝酶与血脂 |
| **非甾体抗炎药（NSAIDs）** | **布洛芬 / 萘普生 / 美洛昔康 / 塞来昔布** | 初诊骨穿与感染排查窗口期的短期退热镇痛桥接，或轻度关节晨僵疼痛对症处理 | 按儿童公斤体重标准剂量餐后口服（避免两种 NSAIDs 叠加使用） | - 胃肠道黏膜刺激、肝酶波动、肾功能影响<br>- **MAS 转化期重要警示**：一旦怀疑或进入早期 MAS（出现血小板下降、AST 升高、凝血异常），**必须立即请医生停用 NSAIDs**（以防加重消化道出血、肝损伤与急性肾损伤；历史上阿司匹林在 sJIA 中极易诱发 MAS 与瑞氏综合征，**儿童 sJIA 严禁使用阿司匹林退热**） |

---

## 5. 22 节病种百科大纲（22-Section Disease Primer Outline）

工作台除顶栏「`?` 疾病概要」四段标准整页面板（`definition` → `evidence` → `landscape` → `trend`，严格遵守 36 号规范与 L13 非肿瘤慢性病出口句）外，在专护知识库与 `docs/DISEASE-PRIMER.md` 中完整构建 **22 节全身型幼年特发性关节炎（sJIA / MAS / sJIA-LD）临床百科大纲**，并附真实可核验的官方指南与患者组织 URL：

### 第一部分：认识 sJIA 与 Still 病连续谱（第 1–5 节）
1. **第 1 节 · 什么是全身型幼年特发性关节炎（sJIA）**：为什么它虽然名字叫“关节炎”，本质却是固有免疫失控引发的全身性自身炎症性疾病？（国家罕见病目录第 74 号 / 合并总序 #436 · `ORPHA:85414`）
2. **第 2 节 · 经典临床四联征与“热起疹出、热退疹消”密码**：每日 ≥39°C 峰谷分明的弛张高热（Quotidian fever）、随体温起伏的一过性鲑鱼粉色斑丘疹（含划痕诱发 Koebner 现象）、关节炎/关节痛，以及肝脾淋巴结肿大与心包炎/胸膜炎。
3. **第 3 节 · 为什么起病初期没有关节肿痛也可能是 sJIA？**：解读 ILAR 2001 分类标准与 PRINTO 2019 / EULAR-PReS 2024 新共识——约 20%–30% 患儿早期仅有数周高热皮疹而关节炎滞后出现，如何理解 sJIA 与成人 Still 病（AOSD）的统一命名？
4. **第 4 节 · 确诊前的“排雷”必经之路：为什么要做骨髓穿刺与感染排查？**：初诊发热待查（FUO）阶段，为什么必须在启动糖皮质激素前优先排除急性淋巴细胞白血病、神经母细胞瘤、淋巴瘤、败血症、EB 病毒感染、川崎病及单基因自身炎症综合征？
5. **第 5 节 · 三种临床病程走向：单相型、多相复发型与持续活动型**：理解疾病的自然演变差异，以及为什么早期“治疗机会窗（Window of Opportunity）”靶向阻断 IL-1/IL-6 有助于预防慢性破坏性关节炎。

### 第二部分：化验单深读与 Ravelli 2016 MAS 生死预警（第 6–10 节）
6. **第 6 节 · 什么是巨噬细胞活化综合征（MAS）？sJIA 最凶险的细胞因子风暴**：约 10% 显性发生、30%–40% 亚临床潜伏的继发性噬血细胞综合征（sHLH），常见诱因包括病毒感染（EBV/流感）、药物变更或自行骤停激素。
7. **第 7 节 · 逐条拆解 Ravelli 2016 国际 MAS 分类标准（`1 + 4` 实验室警戒线）**：发热 sJIA 患儿，**血清铁蛋白 `> 684 ng/mL`** 合并 **血小板 `≤ 181 ×10⁹/L`、AST `> 48 U/L`、甘油三酯 `> 156 mg/dL`（`> 1.76 mmol/L`）、纤维蛋白原 `≤ 3.60 g/L`（`≤ 360 mg/dL`）** 中任意 ≥2 项的临床预警逻辑。
8. **第 8 节 · 救命认知：识破血小板、纤维蛋白原与血沉（ESR）的“反常下降悖论”**：为什么活动期 sJIA 孩子原本高达 600 的血小板和 60 的血沉突然掉回“正常范围”，伴随铁蛋白飙升与弛张热变持续高热，反而是急性 MAS 即将暴发的最高危信号？
9. **第 9 节 · 炎症指标全景拼图：铁蛋白/ESR 比值、CRP、SAA、IL-18 与 S100 钙卫蛋白**：血清游离 IL-18（常高达数万 pg/mL）与 CXCL9（IFN-γ 趋化因子）如何帮助专科医生评估全身炎症底色、MAS 倾向与停药复发风险？
10. **第 10 节 · 关节活动度量表 JADAS-10 / sJADAS 与影像学评估**：如何读懂门诊 JADAS 离散评分（临床非活动期 CID `≤ 1.0 分`）？髋关节、颈椎、腕关节与颞下颌关节（TMJ，“无声关节炎”影响下颌发育）的肌骨超声与增强 MRI 随访重点。

### 第三部分：生物制剂时代、激素减停与 MAS 抢救路径（第 11–15 节）
11. **第 11 节 · 抗 IL-1 靶向生物制剂：阿那白滞素（Anakinra）与卡那单抗（Canakinumab）**：ACR 2021 指南推荐的早期一线无激素/少激素靶向策略，注射部位反应居家冷敷护理与肝酶监测。
12. **第 12 节 · 抗 IL-6R 生物制剂：托珠单抗（Tocilizumab）与“无热/正常 CRP”隐匿感染陷阱**：静脉输注（q2w）与皮下剂型管理；为什么打托珠单抗的孩子得了重症肺炎或早期 MAS 可能既不发烧、CRP 也完全正常？急诊就诊如何准确交底？
13. **第 13 节 · 全身糖皮质激素的“桥接哲学”与科学阶梯减停**：泼尼松与甲泼尼龙等效换算（`5 mg 泼尼松 = 4 mg 甲泼尼龙`）、严禁自行停药的肾上腺轴安全铁律，以及身高曲线、骨密度（补钙+维 D）与眼科裂隙灯（排查白内障/青光眼）保护清单。
14. **第 14 节 · 急性 MAS 多模态冲击抢救武器库**：大剂量甲泼尼龙静脉冲击（IVMP）、环孢素 A（警惕高血压与后部可逆性脑病综合征 PRES）、大剂量阿那白滞素，以及靶向中和 IFN-γ 的单抗 **依马利尤单抗（Emapalumab）** 与 JAK 抑制剂应用背景。
15. **第 15 节 · 慢性多关节炎管理与达标减停（Tapering in CID）**：甲氨蝶呤（MTX 每周一次铁律 + 叶酸补充）在持续性关节炎中的角色；达到临床非活动期（CID）持续 ≥6–12 个月后，“先彻底停完激素，再拉长间隔缓减生物制剂”的指南路径。

### 第四部分：高关注并发症专护——sJIA-LD 肺病与成长守护（第 16–19 节）
16. **第 16 节 · 高度警惕 sJIA 相关肺病（sJIA-LD）：没有咳嗽也可能发生的严重肺部并发症**：认识肺泡蛋白沉积症（PAP）与内源性脂质性肺炎；详解六大高关注背景（`< 2 岁` 起病、既往 MAS、21-三体、`HLA-DRB1*15`、高 IL-18、生物制剂嗜酸粒细胞升高/DRESS 样超敏或输液反应）。
17. **第 17 节 · 家长居家两分钟肺部早筛法：识破“急性指趾杵状变”与脉搏血氧监测**：如何做 Schamroth 菱形窗指尖对合检查观察甲床红肿饱满（Clubbing）？如何规范测量儿童清醒静息与夜间睡眠 SpO₂，以及何时复查胸部高分辨 CT（HRCT）与心脏超声？
18. **第 18 节 · 疫苗接种红绿灯与日常感染防护**：生物制剂与免疫抑制期**严禁接种减毒活疫苗**清单（麻腮风、水痘、卡介苗等）与推荐接种灭活疫苗（灭活流感、肺炎球菌疫苗）时机；校园水痘/流感暴露后的紧急医学联系预案。
19. **第 19 节 · 生长发育、营养运动与儿童青少年心理支持**：追赶性生长（Catch-up growth）管理、急性关节肿痛期关节保护与缓解期游泳/物理康复训练，以及帮助学龄患儿与青春期少年向成人风湿免疫科（Transition care）平稳过渡。

### 第五部分：长期随访日历、家庭应急与官方权威名录（第 20–22 节）
20. **第 20 节 · sJIA 分阶段检验与专科随访日历**：全身活动与调药期（每 1–2 周复查血常规、CRP、铁蛋白、AST/ALT、纤维蛋白原、甘油三酯）、生物制剂稳定维持期（每 4–12 周复查）与年度综合评估（眼科、骨密度、心脏超声、生长发育、TMJ 评估）。
21. **第 21 节 · 家庭急诊直通红旗卡（Offline Emergency Card）**：一页纸汇总必须立即去急诊的 6 类症状（持续不退高热伴萎靡嗜睡、皮肤瘀点/鼻龈出血、呼吸急促或静息 SpO₂ `< 95%`、剧烈头痛视物模糊或抽搐、剧烈腹痛呕吐、托珠单抗输注后皮疹喘憋）与就诊必带信息。
22. **第 22 节 · 国内外官方临床指南、注册登记库与患者公益组织权威名录（Real Official URLs）**：
    - **ACR 2021 Juvenile Idiopathic Arthritis (sJIA & MAS) Guideline (PubMed)**: `https://pubmed.ncbi.nlm.nih.gov/35233993/`
    - **ACR JIA Clinical Practice Guidelines Official Hub**: `https://rheumatology.org/juvenile-idiopathic-arthritis-guideline`
    - **PRINTO / EULAR / ACR 2016 Ravelli MAS Classification Criteria (PubMed)**: `https://pubmed.ncbi.nlm.nih.gov/26861175/`
    - **EULAR / PReS 2024 Recommendations for Still's Disease (sJIA & AOSD) (PubMed)**: `https://pubmed.ncbi.nlm.nih.gov/39317417/`
    - **sJIA-Associated Lung Disease (sJIA-LD) Characterization & Risk Factors — Schulert et al. 2019 (PubMed)**: `https://pubmed.ncbi.nlm.nih.gov/31379071/`
    - **sJIA-LD Emergent High Fatality Lung Disease & HLA-DRB1*15 — Saper et al. 2019 (PubMed)**: `https://pubmed.ncbi.nlm.nih.gov/31562126/`
    - **Orphanet — Systemic-Onset Juvenile Idiopathic Arthritis (ORPHA:85414)**: `https://www.orpha.net/en/disease/detail/85414`
    - **PRINTO (Paediatric Rheumatology International Trials Organisation · 国际儿科风湿病试验组织家长科普多语种库)**: `https://www.printo.it/`
    - **Systemic JIA Foundation (国际全身型幼年特发性关节炎与 MAS/sJIA-LD 患者研究基金会)**: `https://systemicjia.org/`
    - **Arthritis Foundation — Juvenile Idiopathic Arthritis (JIA) Resource Center**: `https://www.arthritis.org/diseases/juvenile-idiopathic-arthritis`
    - **ClinicalTrials.gov — Systemic Juvenile Idiopathic Arthritis & MAS Official Registry**: `https://clinicaltrials.gov/search?cond=Systemic%20Juvenile%20Idiopathic%20Arthritis`

---

## 6. ClinicalTrials.gov API v2 真实临床试验快照统计（2026-11-25）

本工作台已通过 `scripts/fetch-sjia-trials-2026.mjs` 从 ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）拉取真实全身型幼年特发性关节炎（sJIA）、巨噬细胞活化综合征（MAS）、Still 病（Pediatric / Adult-Onset Still's Disease）及 sJIA 相关肺病（sJIA-LD）临床试验，并在入库阶段 100% 过滤剔除健康受试者研究（`healthyVolunteers === true`）与预防性疫苗研究，同步生成 `data/trials.json`、`research/sjia/` 四件套（`trials.jsonl`、`trials.sqlite`、`manifest.json`、`SUMMARY.md`）与 `research/trials-snapshot.json`：

- **快照日期**：`2026-11-25`（UTC: `2026-11-25T12:47:39.617Z`）
- **去重且剔除健康受试者/预防性疫苗后真实试验总数**：**72 条**（健康受试者残留 **0 条**，预防性疫苗残留 **0 条**）
- **含中国/港澳台研究中心试验**：**9 条**
- **研究类型分布**：干预性临床试验（`INTERVENTIONAL`）49 条、观察性/自然史登记研究（`OBSERVATIONAL`）23 条
- **招募状态分布**：`COMPLETED` 32 条、`RECRUITING` 13 条、`UNKNOWN` 8 条、`ACTIVE_NOT_RECRUITING` 6 条、`TERMINATED` 6 条、`NOT_YET_RECRUITING` 5 条、`WITHDRAWN` 2 条
- **5 组检索式命中明细**：
  1. `ctgov-sjia` (`Systemic Juvenile Idiopathic Arthritis`): API `totalCount = 94`，拉取 60 条
  2. `ctgov-mas` (`Macrophage Activation Syndrome`): API `totalCount = 30`，拉取 30 条
  3. `ctgov-stills` (`Still Disease`): API `totalCount = 142`，拉取 50 条
  4. `ctgov-aosd` (`Adult-Onset Still Disease`): API `totalCount = 27`，拉取 27 条
  5. `ctgov-sjia-ld` (`Systemic Juvenile Idiopathic Arthritis Lung Disease`): API `totalCount = 11`，拉取 11 条
- **快照一致性校验**：`node scripts/check-trial-snapshot.mjs .` → `CHECK .../research/sjia: records=72/72 sourceStatuses=5` → `PASS snapshot consistency: 1 snapshot(s)`。

---

## 7. 给 `@sjia-builder` 的实现与红线交接清单

1. **全局命名空间与身份契约（零他病种残留铁律）**：
   - **`window.SJIA_APP`**：在 `scripts/migrate-public.mjs` 与 `public/app.js` 两处**必须完全一致使用 `window.SJIA_APP`**（日志前缀 `[sjiapal]`）。
   - `lib/identity.js`：`PLUGIN_ID = 'sjia-main'`、`API_PREFIX = 'sjia'`、`HOME_DIR = '.dsh-sjia'`、`DB_FILE = 'sjia-workbench.sqlite'`、`UI_ENTRY = '/sjia/index.html'`。
   - `dsh/index.js`：路由前缀 `/sjia` 与 `/api/sjia`，包名 `@xyb-community/sjia-workbench`，`cordis.patch.yml` 使用 `dshHomePath('sjia')`。
   - **视觉主题色**：建议采用温润明朗的儿科暖珊瑚橙/晨曦琥珀粉或暖杏青色系（贴合“鲑鱼粉皮疹与幼苗守护”意象，高可读对比度），完整保留 `public/style.css` 的 `UI-COMPAT-BEGIN...END` 对齐层；**100% 清除所有 MEN/降钙素/嗜铬细胞瘤/甲状腺髓样癌/塞普替尼/CNS/胶质瘤等参考模板残留词**！
2. **4 组 8 项核心指标键名（`metric_defs` 与前端 `METRIC_META` 100% 统一）**：
   - `FERRITIN`：血清铁蛋白（`ng/mL`，正常 `15 – 150`，Ravelli MAS 警戒 `> 684`）
   - `AST`：天门冬氨酸氨基转移酶（`U/L`，正常 `10 – 40`，Ravelli MAS 警戒 `> 48`）
   - `PLATELET`：血小板计数（`×10⁹/L`，正常 `150 – 400`，Ravelli MAS 反常下降警戒 `≤ 181`）
   - `FIBRINOGEN`：血浆纤维蛋白原（`g/L`，正常 `2.00 – 4.00`，Ravelli MAS 反常下降警戒 `≤ 3.60`）
   - `CRP`：C 反应蛋白（`mg/L`，正常 `0.0 – 8.0`，提示托珠单抗期间可假阴性）
   - `MAX_TEMP`：每日最高体温（`°C`，正常 `36.0 – 37.3`，关注 ≥39°C 弛张热转持续稽留热）
   - `STEROID_DOSE`：全身糖皮质激素日剂量（泼尼松等效 `mg/d`，达标停药理想 `0.0`，严禁骤停）
   - `JADAS_SCORE`：JADAS-10 关节炎活动度评分（`分`，**离散指标 `discrete: true`**，临床非活动期 CID 参考 `≤ 1.0`；**在一图秀中必须渲染为离散散点无连线**！）
3. **疾病概要（`primer-data.js`）L13 固定出口句特别提醒**：
   - sJIA 属于**非肿瘤慢性自身炎症性罕见病**，已在本仓 `docs/SPEC.md` 与 `docs/DISEASE-PRIMER.md` 正式登记第二句固定出口（原字照抄）：
     > `以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。`
   - 注意：`primer-data.js` 的 `landscape` 段只列手段**类别**（如全身抗炎桥接治疗、细胞因子受体靶向生物制剂治疗、传统改善病情抗风湿药治疗、巨噬细胞活化综合征多模态免疫抑制抢救、相关肺病多学科免疫调节与支持治疗、康复与物理治疗），避免在 `primer-data.js` 趋势段使用“有望/突破/首选/优于/推荐”等禁词，确保 `check-primer-links.mjs` 与 `probe-disease-primer.mjs` 10/10 全绿。
4. **关键工程与交互红线**：
   - `src/client.js`：直接渲染 React `conversation` 节点（严禁 `h(conversation)`），支持 `newSession` + `defaultWorkspace`。
   - 治疗与用药页：顶部与底部均提供 `data-action="add-treatment"` 按钮 + 专科 `<dialog>` 弹窗（支持录入托珠单抗、阿那白滞素、卡那单抗、依马利尤单抗、泼尼松/甲泼尼龙冲击与阶梯减量、环孢素 A、甲氨蝶呤 qw 等，并内置「严禁自行骤停激素 / 托珠单抗掩盖发热与 CRP / 禁打减毒活疫苗」安全核对提示），提交后持久化至 SQLite。
   - 临床试验匹配（`lib/trial-match.js` + `dsh/workbench.js`）：读取 `research/sjia/trials.sqlite`、`research/trials-snapshot.json` 与 `data/trials.json`（72 条真实快照），展示三要素（研究目的 / 给药方式 / 用药方案与关键入排）+ `.tc-score` 评分方块，对健康受试者/预防性疫苗研究执行硬性排除（`pct: 0, tier: '硬性条件不满足'`）并配回归单测。
   - 工具栏防挤压 `min-width: 180px; flex-shrink: 0`；顶栏 `#btn-primer` 单一 `data-primer-open`（无重复 `?`）；桌面端隐藏 `.mobile-only`；`package.json` `check` 首两项必为：`node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`（未定义 CSS 类 ≤ 2）。
