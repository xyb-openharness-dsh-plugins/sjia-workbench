/* 36 号 · 疾病概要（全身型幼年特发性关节炎 sJIA · 小幼宝 SjiaPal · 罕见病 #74 / 国家目录 #436）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '全身型幼年特发性关节炎（Systemic Juvenile Idiopathic Arthritis, sJIA · 罕见病 #74 / 国家目录 #436）',
  brand: '小幼宝 SjiaPal',
  updated: '2026-11-25',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供背景认知与复诊沟通准备，不构成诊断或个体化治疗选择。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '全身型幼年特发性关节炎（sJIA，ORPHA:85414）是儿童期起病的多基因自身炎症性疾病，本质由固有免疫过度活化及 IL-1、IL-6、IL-18 等促炎细胞因子失控驱动；2024 年 EULAR/PReS 共识将其与成人 Still 病（AOSD）统一为 Still 病连续谱系。',
      points: [
        '典型临床特征：每日 1–2 次骤升至 ≥39 °C 峰谷分明的弛张高热、随体温起伏的一过性鲑鱼粉色斑丘疹、对称性关节炎/关节痛，以及肝脾淋巴结肿大或浆膜炎（心包炎/胸膜炎）；部分患儿早期仅高热皮疹，关节症状可滞后数周出现。',
        '巨噬细胞活化综合征（MAS）：约 10% 显性发生、30%–40% 亚临床潜伏的致命性细胞因子风暴（继发性 sHLH）。Ravelli 2016 国际标准：发热 sJIA 患儿血清铁蛋白 >684 ng/mL，并伴血小板 ≤181 ×10⁹/L、AST >48 U/L、甘油三酯 >156 mg/dL、纤维蛋白原 ≤3.60 g/L 中至少 2 项。',
        '高关注并发症 sJIA 相关肺病（sJIA-LD）：表现为肺泡蛋白沉积症（PAP）与内源性脂质性肺炎，多见于 <2 岁起病、既往反复 MAS、携带 HLA-DRB1*15 或生物制剂超敏反应患儿；居家需定期观察急性指（趾）杵状变与静息/睡眠 SpO₂。'
      ],
      sources: [
        {
          org: 'Orphanet Rare Disease Portal',
          doc: 'Systemic-Onset Juvenile Idiopathic Arthritis (ORPHA:85414)',
          version: '公开条目',
          original: false,
          secondaryUrl: 'https://www.orpha.net/en/disease/detail/85414',
          note: '国际罕见病权威疾病百科与编码入口'
        },
        {
          org: 'PRINTO',
          doc: 'Paediatric Rheumatology International Trials Organisation · sJIA 家长科普库',
          version: '公开多语种入口',
          original: false,
          secondaryUrl: 'https://www.printo.it/pediatric-rheumatology/GB/info/2/Systemic-Juvenile-Idiopathic-Arthritis',
          note: '国际儿科风湿病试验组织公开家长科普入口'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台严格依据公开国际与国内权威儿科风湿免疫指南整理客观字段结构，明确标注来源与原件状态，所有初诊骨穿排雷、MAS 抢救与生物制剂/激素调整均归儿科风湿免疫主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['ACR（美国风湿病学会）', 'ACR Guideline for the Treatment of JIA: sJIA & MAS', '2021 / 2022（PMID: 35233993）', { url: 'https://pubmed.ncbi.nlm.nih.gov/35233993/', kind: 'hub', text: 'PubMed 官方摘要入口 ↗', note: 'Onel KB et al., Arthritis Rheumatol 2022' }, '对齐无 MAS 与合并 MAS 的 IL-1/IL-6 生物制剂早期路径及先减停激素原则'],
          ['PRINTO / EULAR / ACR', '2016 Classification Criteria for MAS Complicating sJIA', '2016（PMID: 26861175）', { url: 'https://pubmed.ncbi.nlm.nih.gov/26861175/', kind: 'hub', text: 'PubMed 官方摘要入口 ↗', note: 'Ravelli A et al., Arthritis Rheumatol 2016' }, '对齐铁蛋白 >684 合并血小板/AST/甘油三酯/纤维蛋白原反常变化监测红线'],
          ['EULAR / PReS', 'Recommendations for the Diagnosis and Management of Still\'s Disease', '2024（PMID: 39317417）', { url: 'https://pubmed.ncbi.nlm.nih.gov/39317417/', kind: 'hub', text: 'PubMed 官方摘要入口 ↗', note: 'Fautrel B et al., Ann Rheum Dis 2024' }, '对齐 Still 病连续谱、无激素达标随访、sJIA-LD 肺病筛查与抗 IFN-γ 路径'],
          ['ClinicalTrials.gov', 'API v2 离线快照（72 条）', '2026-11-25', { url: 'https://clinicaltrials.gov/search?cond=Systemic%20Juvenile%20Idiopathic%20Arthritis', kind: 'hub', text: '官方检索入口 ↗', note: '官方检索入口，本台仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        {
          org: 'ACR',
          doc: '2021 American College of Rheumatology Guideline for the Treatment of JIA (sJIA)',
          version: '2022',
          entry: true,
          url: 'https://pubmed.ncbi.nlm.nih.gov/35233993/',
          note: 'PubMed 官方文献入口'
        },
        {
          org: 'PRINTO / EULAR / ACR',
          doc: '2016 Classification Criteria for Macrophage Activation Syndrome Complicating sJIA',
          version: '2016',
          entry: true,
          url: 'https://pubmed.ncbi.nlm.nih.gov/26861175/',
          note: 'PubMed 官方文献入口'
        },
        {
          org: 'EULAR / PReS',
          doc: '2024 Recommendations for Still\'s Disease (sJIA & AOSD)',
          version: '2024',
          entry: true,
          url: 'https://pubmed.ncbi.nlm.nih.gov/39317417/',
          note: 'PubMed 官方文献入口'
        },
        {
          org: 'sJIA-LD Multi-Center Consortium',
          doc: 'Systemic JIA-Associated Lung Disease: Characterization & Risk Factors',
          version: '2019',
          entry: true,
          url: 'https://pubmed.ncbi.nlm.nih.gov/31379071/',
          note: 'PubMed 官方文献入口'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗全景（按文献与指南中的手段类别排列）',
      intro: '以下按临床路径列出文献与指南中涉及的手段类别，仅作病历归档与医患沟通时的词汇对齐。',
      points: [
        '全身抗炎桥接治疗：在骨髓穿刺排除血液肿瘤与感染后，用于急性高热、浆膜炎（如心包积液）的短期全身糖皮质激素桥接与病情稳定后的阶梯减停管理（连续使用后严禁自行骤停）。',
        '细胞因子受体靶向生物制剂治疗：针对核心驱动通路的白介素-1 抑制剂（阿那白滞素、卡那单抗）与白介素-6 受体拮抗剂（托珠单抗）；其中托珠单抗治疗期间可屏蔽发热与 CRP 升高，需结合铁蛋白与临床症状识别隐匿感染或 MAS。',
        '传统改善病情抗风湿药与小分子靶向治疗：对全身热退后遗留持续性外周多关节炎使用甲氨蝶呤（每周 1 次并配合叶酸）等方案，或在难治性情景下由专科评估 JAK 抑制剂等路径。',
        '巨噬细胞活化综合征（MAS）多模态免疫抑制抢救：急危重症住院期采用大剂量甲泼尼龙静脉冲击联合环孢素 A、白介素-1 受体拮抗剂，以及针对难治性病例的抗 IFN-γ 单抗（依马利尤单抗）等生命支持救治。',
        'sJIA 相关肺病（sJIA-LD）多学科免疫调节与呼吸支持：结合胸部高分辨 CT、肺动脉压超声与指脉氧监测，由儿科风湿与呼吸专科协同评估 T 细胞靶向调节与呼吸支持方案。',
        '康复、骨保护与成长随访支持：包括钙与维生素 D 补充、身高生长曲线监测、眼科裂隙灯定期排查，以及急性期关节保护与缓解期物理康复训练。',
        '以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。'
      ],
      exitNote: '以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。',
      sources: [
        {
          org: 'Systemic JIA Foundation',
          doc: 'Patient & Family Resources for sJIA, MAS & sJIA-LD',
          version: '公开入口',
          entry: true,
          url: 'https://systemicjia.org/about-sjia/',
          note: '国际全身型 JIA 患者与家庭公益基金会'
        },
        {
          org: 'ACR',
          doc: 'JIA Clinical Practice Guidelines Official Hub',
          version: '2021 / 2022',
          entry: true,
          url: 'https://rheumatology.org/juvenile-idiopathic-arthritis-guideline',
          note: '美国风湿病学会 JIA 官方指南页'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 疾病发展与近年的研究方向',
      intro: '以下仅陈述当前已发表文献与临床试验登记库中公开记录的研究方向与本台快照现状：',
      bullets: [
        'Still 病连续谱统一与早期机会窗：2024 年 EULAR/PReS 共识提出将儿童 sJIA 与成人 AOSD 纳入同一疾病谱管理，并在临床研究中探索早期靶向干预与达到临床非活动期（CID）后的减停节奏。',
        'IFN-γ 与双靶点生物制剂：在传统激素与单靶点控制不佳的 MAS 场景中，抗 IFN-γ 单抗（Emapalumab）及同时靶向 IL-1β/IL-18 的双特异性抗体（如 MAS825）已进入临床试验与登记队列评估。',
        'sJIA-LD 机制与多中心登记队列：学界正围绕高血清 IL-18、HLA-DRB1*15 等位基因与生物制剂嗜酸粒细胞增多/超敏反应开展多中心自然史登记研究，以厘清肺泡蛋白沉积样病变的演进规律。',
        'ClinicalTrials.gov 快照实采统计（2026-11-25）：本台离线快照共收录 72 条真实 sJIA / MAS / Still 病 / sJIA-LD 研究（已剔除健康受试者与预防性疫苗研究），其中干预性试验 49 条、观察性登记 23 条，含中国/港澳台研究中心 9 条；所有条目登记状态一律标为「未核实」。'
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov',
          doc: 'Systemic Juvenile Idiopathic Arthritis & MAS Official Registry',
          version: '2026-11-25 快照（72 条）',
          entry: true,
          url: 'https://clinicaltrials.gov/search?cond=Systemic%20Juvenile%20Idiopathic%20Arthritis',
          note: '美国国立医学图书馆临床试验官方检索入口'
        },
        {
          org: 'sJIA-LD Research',
          doc: 'Emergent High Fatality Lung Disease in sJIA & HLA-DRB1*15 (Saper et al.)',
          version: '2019',
          entry: true,
          url: 'https://pubmed.ncbi.nlm.nih.gov/31562126/',
          note: 'PubMed 官方文献入口'
        }
      ]
    }
  ]
}
