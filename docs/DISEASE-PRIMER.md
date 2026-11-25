# 疾病概要 · 全身型幼年特发性关节炎（sJIA）

> 本项目实例文件，由 `xyb-workbench-starter` 的 `templates/DISEASE-PRIMER.md` 实例化而来。
> 规范：`docs/36-DISEASE-PRIMER.md`。完整 22 节病种百科大纲同步见 [CLINICAL_SPEC.md](file:///Users/qinxiaoqiang/Downloads/sjia-workbench/docs/CLINICAL_SPEC.md#L118-L176)。

- 项目 / 品牌：小幼宝 SjiaPal（`@xyb-community/sjia-workbench`）
- 病种：全身型幼年特发性关节炎（Systemic Juvenile Idiopathic Arthritis, sJIA；罕见病目录 #74 / 国家目录合并总序 #436；ORPHA:85414）
- 最后更新：2026-11-25
- 数据文件：`prototypes/v0.2/primer-data.js` 与 `public/primer-data.js`（`window.DISEASE_PRIMER`）
- README 对应段：`## 疾病概要`

## 1 定义（`definition`）

全身型幼年特发性关节炎（Systemic Juvenile Idiopathic Arthritis, sJIA；旧称全身起病型幼年类风湿关节炎或儿童 Still 病）是发生于 16 岁以下儿童、以固有免疫系统异常活化和全身性自身炎症反应为核心特征的罕见风湿免疫疾病，已被列入中国《第二批罕见病目录》第 74 号（两批目录合并总序 #436，Orphanet 编号 ORPHA:85414）。按国际风湿病学会联盟（ILAR）分类标准及 2024 年欧洲抗风湿病联盟与欧洲儿科风湿病学会（EULAR/PReS）联合共识，sJIA 与成人起病型 Still 病（AOSD）属于同一连续疾病谱系（统称 Still 病），典型表现为每日骤升骤降的弛张高热、随体温升降出没的一过性鲑鱼粉色斑丘疹、单关节或多关节炎，常伴全身淋巴结肿大、肝脾肿大及心包炎或胸膜炎等浆膜炎表现。临床病程可分为单相型、多相复发型与持续活动型三类，可在婴幼儿至青春期各年龄段起病（常见于 2–5 岁），部分患儿可继发巨噬细胞活化综合征（MAS）或 sJIA 相关肺病（sJIA-LD）。

**来源**：ILAR · International League of Associations for Rheumatology Classification of Juvenile Idiopathic Arthritis · Edmonton Revision（2001/2004，PMID: 14872053）· 未取得原件，据 PubMed 公开摘要 · 页码待核 ｜ EULAR/PReS · Recommendations for the diagnosis and management of Still's disease（2024，PMID: 39317417）· 未取得原件，据 PubMed 公开摘要 · 页码 P1614–P1627 ｜ Orphanet · Systemic-onset juvenile idiopathic arthritis（ORPHA:85414）· 公开条目已核对

## 2 医学资料规范和指南情况（`evidence`）

| 机构 | 文件 | 版本 / 年份 | 原件 | 本台的用途 |
|---|---|---|---|---|
| ACR（美国风湿病学会） | 2021 ACR Guideline for the Treatment of JIA: Oligoarthritis, TMJ Arthritis, and Systemic JIA | 2021（2022 发表，PMID: 35233993） | 未取得原件（据 PubMed 公开摘要与官方入口） | 梳理无 MAS 与合并 MAS 的 sJIA 生物制剂类别、糖皮质激素减停原则及临床非活动期随访记录维度 |
| PRINTO / EULAR / ACR | 2016 Classification Criteria for Macrophage Activation Syndrome Complicating sJIA（Ravelli 标准） | 2016（PMID: 26861175） | 未取得原件（据 PubMed 公开摘要） | 对齐血清铁蛋白、血小板、AST、纤维蛋白原及甘油三酯在 MAS 预警记录中的实验室参考口径，本台不做自动诊断 |
| EULAR / PReS | Recommendations for the diagnosis and management of Still's disease (sJIA and AOSD) | 2024（PMID: 39317417） | 未取得原件（据 PubMed 公开摘要） | 对齐 Still 病连续谱命名、早期达标治疗（T2T）框架及 sJIA 相关肺病（sJIA-LD）筛查关注维度 |
| 中国医师协会儿科医师分会风湿免疫学组 | 《全身型幼年特发性关节炎诊断与治疗中国专家共识（2023年版）》 | 2023 年版（《中国实用儿科杂志》第38卷第5期） | 未取得原件（据公开学术摘要） | 对齐国内儿科初诊骨髓穿刺鉴别、生物制剂监测、疫苗禁忌及儿科向成人科过渡随访口径 |
| ClinicalTrials.gov | Systemic JIA / MAS / Still Disease API v2 检索快照（`research/sjia/`） | 2026-11-25（72 条） | 自采快照已取得（第三方原件未存档） | 支撑本台离线临床试验检索、三要素与符合度对照展示 |

**来源**：见上表逐行。

## 3 目前治疗全景概要（`landscape`）

按**受累器官与病情轻重**分组，只列指南与文献列举过的治疗手段**类别**，不排序、不比优劣、不列具体处方剂量：

### 3.1 全身急性炎症活动期与早期控制
- 靶向细胞因子信号通路的生物制剂类治疗：包括白细胞介素-1（IL-1）通路拮抗剂类与白细胞介素-6（IL-6）受体拮抗剂类生物制剂，用于控制全身高热、皮疹及急性时相炎症反应。取舍属于医生判断。
- 非甾体抗炎药与短期全身糖皮质激素桥接类治疗：用于初诊鉴别评估窗口期对症退热镇痛，或在重度全身浆膜炎及高炎症状态下作短期抗炎桥接，病情受控后按医嘱逐步递减。

### 3.2 慢性持续性关节受累期
- 传统改善病情抗风湿药（csDMARDs）与靶向合成小分子抑制剂类治疗：用于全身炎症控制后仍存在持续性外周关节炎或慢性复发病程的联合维持管理，配合关节保护与物理康复训练。
- 局部关节腔内抗炎注射与多学科康复干预类手段：用于单发或寡关节顽固滑膜炎（含颞下颌关节、髋关节等重点部位）的功能保护与运动康复支持。

### 3.3 合并巨噬细胞活化综合征（MAS）或相关肺病（sJIA-LD）等重症受累情形
- 巨噬细胞活化综合征多模态强化免疫抑制与抗细胞因子抢救类治疗：包括大剂量静脉糖皮质激素冲击类、钙调磷酸酶抑制剂类、白细胞介素-1 通路阻断类、抗 γ-干扰素（IFN-γ）靶向类治疗，以及凝血因子补充与重症监护生命支持。
- 相关肺部受累（sJIA-LD）多学科联合免疫调节与呼吸支持类管理：在儿科风湿免疫科、呼吸科与重症团队共同评估下，开展氧合监测、感染预防及针对 T 细胞/多通路炎症的个体化免疫调节管理。

**这一段末尾固定出口（非肿瘤慢性病登记原话，已同步登记于 `docs/SPEC.md`）：**

> 以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。

**来源**：ACR · 2021 Guideline for the Treatment of JIA（2022，PMID: 35233993）· 未取得原件，据 PubMed 公开摘要 ｜ EULAR/PReS · Recommendations for Still's disease（2024，PMID: 39317417）· 未取得原件，据 PubMed 公开摘要

## 4 发展趋势（`trend`）

只列**已发生的事实**，每条均带明确年份或日期：

1. **分类与诊断标准演进**：2016 年 3 月，EULAR、ACR 与 PRINTO 联合发布 sJIA 合并巨噬细胞活化综合征（MAS）国际分类标准（Ravelli 标准，PMID: 26861175）；2024 年 9 月，EULAR 与 PReS 联合发布首部跨年龄段 Still 病诊疗推荐意见（PMID: 39317417），将儿童 sJIA 与成人起病型 Still 病（AOSD）整合为同一疾病连续体。
2. **临床实践指南更新**：2022 年 3 月，美国风湿病学会（ACR）正式发表《2021 年幼年特发性关节炎治疗指南（少关节型、颞下颌关节炎与全身型分册）》（PMID: 35233993），分设无 MAS 与合并 MAS 的全身型 JIA 独立章节；2023 年 5 月，中国医师协会儿科医师分会风湿免疫学组在《中国实用儿科杂志》发布《全身型幼年特发性关节炎诊断与治疗中国专家共识（2023年版）》（更新自 2019 年首版）。
3. **国家罕见病目录纳入与监管批件记录**：2023 年 9 月，中国国家卫生健康委等六部门联合发布《第二批罕见病目录》，正式将「全身型幼年特发性关节炎」收录为第 74 号病种；在靶向药物审批方面，抗 IL-6R 单抗托珠单抗（Tocilizumab）、抗 IL-1β 单抗卡那单抗（Canakinumab）、IL-1 受体拮抗剂阿那白滞素（Anakinra）及用于 sJIA/Still 病继发难治性 MAS 的抗 IFN-γ 单抗依马利尤单抗（Emapalumab，FDA 批准记录）先后在欧美或国内获批相关适应症（具体国内批件号与医保报销范围以国家药监局 NMPA 官方批件为准，本台未逐一核实批件原件）。
4. **在研临床试验登记规模与阶段分布**：截至 2026-11-25，通过 ClinicalTrials.gov API v2 以 `Systemic Juvenile Idiopathic Arthritis`、`Macrophage Activation Syndrome`、`Still Disease` 等 5 组检索式拉取、去重并剔除健康受试者与预防性疫苗研究后，本台快照共收录相关临床研究 72 条（其中干预性研究 49 条、观察性研究 23 条；招募中 13 条、尚未招募 5 条、已完成 32 条；I 期 8 条、II 期 20 条、III 期 19 条；含中国研究中心 9 条）。

**来源**：Ravelli A et al. · Arthritis Rheumatol（2016，PMID: 26861175）｜ Onel KB et al. · Arthritis Rheumatol（2022，PMID: 35233993）｜ Fautrel B et al. · Ann Rheum Dis（2024，PMID: 39317417）｜ 国家卫生健康委《第二批罕见病目录》（2023-09）｜ ClinicalTrials.gov API v2 自采快照（检索日 2026-11-25）

## 5 22 节病种百科全景章节索引（供工作台专护百科与学习导航使用）

1. 什么是全身型幼年特发性关节炎（sJIA · 罕见病 #74 / 国家目录 #436）
2. 经典临床四联征与“热起疹出、热退疹消”鲑鱼粉皮疹特征
3. 为什么早期没有关节炎也可能是 sJIA？（ILAR vs PRINTO / EULAR-PReS 2024）
4. 初诊发热待查（FUO）必经排雷：骨髓穿刺排除血液肿瘤与严重感染
5. 三种临床病程表型：单相型、多相复发型与持续活动型
6. 什么是巨噬细胞活化综合征（MAS）？细胞因子风暴机制与常见诱因
7. Ravelli 2016 国际 MAS 分类标准逐条解读（铁蛋白 `>684` + 4 项次要指标）
8. 识破血小板、纤维蛋白原与血沉（ESR）的“反常下降悖论”
9. 炎症标志物拼图：铁蛋白/ESR 比值、CRP、IL-18、S100 蛋白与 CXCL9
10. JADAS-10 / sJADAS 离散活动度评分与髋/颈椎/颞下颌关节（TMJ）影像监测
11. 抗 IL-1 生物制剂管理（阿那白滞素 Anakinra 与卡那单抗 Canakinumab）
12. 抗 IL-6R 生物制剂管理（托珠单抗 Tocilizumab 与“无热/正常 CRP”隐匿感染防线）
13. 全身糖皮质激素桥接、阶梯减停铁律与骨骼/身高/眼科保护
14. 急性 MAS 多模态抢救路径（甲泼尼龙冲击、环孢素 A、阿那白滞素与依马利尤单抗）
15. 慢性多关节炎管理（甲氨蝶呤 qw + 叶酸）与临床非活动期（CID）达标减停顺序
16. 高度警惕 sJIA 相关肺病（sJIA-LD）：高关注人群与超敏反应信号
17. 家长居家肺部早筛两步法：指趾急性杵状变观察与静息/睡眠 SpO₂ 监测
18. 疫苗接种红绿灯：生物制剂与激素期严禁减毒活疫苗清单与灭活疫苗策略
19. 追赶性生长、物理康复与青春期向成人风湿免疫科过渡（Transition Care）
20. sJIA 分阶段检验与多学科随访日历（活动期 / 维持期 / 年度评估）
21. 家庭急诊直通红旗卡（6 类危急体征与急诊交底话术）
22. 国内外官方指南、临床试验注册库与患者公益组织权威链接名录

## 6 落地清单与验收（交由 `@sjia-builder` 执行验证）

- [ ] `prototypes/v0.2/primer.css` 与 `public/primer.css`
- [ ] `prototypes/v0.2/primer.js` 与 `public/primer.js`
- [ ] `prototypes/v0.2/primer-data.js` 与 `public/primer-data.js`（自持 `definition / evidence / landscape / trend` 四段唯一源，含 L13 非肿瘤慢性病出口句）
- [ ] 顶栏单一 `#btn-primer` 带 `data-primer-open`（无重复 `?`）
- [ ] `README.md` 的 `## 疾病概要` 四段正文与 `primer-data.js` 同源一致
- [ ] `node scripts/check-primer-links.mjs` 与 `node scripts/probe-disease-primer.mjs` 10/10 全绿

## 7 本项目教训

- sJIA 属于非肿瘤慢性自身炎症性罕见病，没有肿瘤 TNM 分期与一二三线化疗线序；因此在 `landscape` 段必须选用 36 号规范登记的第二句出口（「按受累器官与病情轻重排列」），且只列治疗手段类别，不列具体药名对比或推荐话术。
- 未取得 PDF 原件的国际指南（ACR 2021、Ravelli 2016、EULAR/PReS 2024）与国内专家共识必须在来源与表格中如实标明「未取得原件，据 PubMed 公开摘要」，仅自采的 ClinicalTrials.gov 72 条试验快照标为自采快照。
