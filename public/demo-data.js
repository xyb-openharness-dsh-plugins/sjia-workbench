/* 小幼宝 SjiaPal · 全身型幼年特发性关节炎（sJIA）工作台 合成演示数据集（0 患者访谈 · 0 临床审核）
 * 严格遵循：
 *   - 4 组 × 8 项核心指标（FERRITIN / AST / PLATELET / FIBRINOGEN / CRP / MAX_TEMP / STEROID_DOSE / JADAS_SCORE[discrete:true]）
 *   - 档案 A（乐乐 · 6岁男童 · 4岁起病持续型 · 既往MAS抢救缓解后卡那单抗维持与激素减停期）
 *   - 档案 B（朵朵 · 11岁女童 · 1.8岁幼儿起病多相转持续多关节型 · 托珠单抗q2w + MTX · sJIA-LD筛查）
 */
window.DEMO_DATA = {
  TODAY: '2026-11-25',

  METRIC_GROUPS: [
    { key: 'mas_ferritin_liver', title: '第一组：MAS 铁蛋白与肝酶预警组' },
    { key: 'mas_paradox_coag', title: '第二组：MAS 消耗性血象与凝血反常组' },
    { key: 'systemic_fever', title: '第三组：全身自身炎症与热型追踪组' },
    { key: 'steroid_joint_t2t', title: '第四组：激素减停负荷与关节达标组' }
  ],

  METRIC_DEFS: [
    {
      key: 'FERRITIN',
      title: '血清铁蛋白（Ferritin）',
      shortTitle: '铁蛋白',
      category: 'mas_ferritin_liver',
      catTitle: '第一组：MAS 铁蛋白与肝酶预警组',
      unit: 'ng/mL',
      decimals: 0,
      chartMode: 'curve',
      discrete: false,
      changeMode: 'pct',
      color: '#dc2626',
      ctcaeTerm: '细胞因子释放综合征 / MAS 预警',
      refNote: '儿童常见参考 15–150 ng/mL；Ravelli 2016 MAS 必备主门禁 >684 ng/mL；即使使用托珠单抗导致 CRP 正常时仍可敏感反映隐匿 MAS'
    },
    {
      key: 'AST',
      title: '谷草转氨酶（AST）',
      shortTitle: 'AST',
      category: 'mas_ferritin_liver',
      catTitle: '第一组：MAS 铁蛋白与肝酶预警组',
      unit: 'U/L',
      decimals: 0,
      chartMode: 'curve',
      discrete: false,
      changeMode: 'pct',
      color: '#d97706',
      ctcaeTerm: '天门冬氨酸氨基转移酶升高',
      refNote: '儿童常见参考 10–40 U/L；Ravelli 2016 MAS 次要标准 >48 U/L；>120 U/L（3×ULN）需警惕 MAS 肝浸润或生物制剂/MTX 肝损'
    },
    {
      key: 'PLATELET',
      title: '血小板计数（PLT）',
      shortTitle: '血小板',
      category: 'mas_paradox_coag',
      catTitle: '第二组：MAS 消耗性血象与凝血反常组',
      unit: '×10⁹/L',
      decimals: 0,
      chartMode: 'curve',
      discrete: false,
      changeMode: 'pct',
      color: '#0e7490',
      ctcaeTerm: '血小板计数减少',
      refNote: '常见参考 150–400 ×10⁹/L；Ravelli 2016 MAS 次要标准 ≤181 ×10⁹/L（注意“假性好转悖论”：从高位 500–700 断崖腰斩至 ≤181 即是早期 MAS 警报）'
    },
    {
      key: 'FIBRINOGEN',
      title: '血浆纤维蛋白原（FIB）',
      shortTitle: '纤维蛋白原',
      category: 'mas_paradox_coag',
      catTitle: '第二组：MAS 消耗性血象与凝血反常组',
      unit: 'g/L',
      decimals: 2,
      chartMode: 'curve',
      discrete: false,
      changeMode: 'pct',
      color: '#7c3aed',
      ctcaeTerm: '纤维蛋白原降低 / DIC 风险',
      refNote: '常见参考 2.00–4.00 g/L；Ravelli 2016 MAS 次要标准 ≤3.60 g/L（背面同步核对空腹甘油三酯 >156 mg/dL）；<1.50 g/L 警示出血风险'
    },
    {
      key: 'CRP',
      title: 'C 反应蛋白（CRP）',
      shortTitle: 'CRP',
      category: 'systemic_fever',
      catTitle: '第三组：全身自身炎症与热型追踪组',
      unit: 'mg/L',
      decimals: 1,
      chartMode: 'curve',
      discrete: false,
      changeMode: 'pct',
      color: '#c2410c',
      ctcaeTerm: '全身炎症反应',
      refNote: '常见参考 0.0–8.0 mg/L；特别警示：使用托珠单抗（抗 IL-6R）期间，发生重症感染或早期 MAS 时 CRP 可呈药理性假阴性（<1.0 mg/L）'
    },
    {
      key: 'MAX_TEMP',
      title: '每日最高体温',
      shortTitle: '最高体温',
      category: 'systemic_fever',
      catTitle: '第三组：全身自身炎症与热型追踪组',
      unit: '°C',
      decimals: 1,
      chartMode: 'curve',
      discrete: false,
      changeMode: 'abs',
      color: '#be185d',
      ctcaeTerm: '发热 / 热型转变',
      refNote: '正常 36.0–37.3 °C；典型 sJIA 为每日 1–2 次 ≥39.0 °C 弛张热；若突变为全天持续不退稽留高热伴精神萎靡，立即急诊排查 MAS'
    },
    {
      key: 'STEROID_DOSE',
      title: '泼尼松等效日剂量',
      shortTitle: '激素日剂量',
      category: 'steroid_joint_t2t',
      catTitle: '第四组：激素减停负荷与关节达标组',
      unit: 'mg/d',
      decimals: 1,
      chartMode: 'curve',
      discrete: false,
      changeMode: 'abs',
      color: '#059669',
      ctcaeTerm: '糖皮质激素暴露负荷',
      refNote: '达标理想值 0.0 mg/d（5 mg 泼尼松 = 4 mg 甲泼尼龙）；连续用药 >2 周严禁自行骤停，以防肾上腺皮质危象与暴发性 MAS 反跳'
    },
    {
      key: 'JADAS_SCORE',
      title: 'JADAS-10 活动度评分（离散）',
      shortTitle: 'JADAS 评分',
      category: 'steroid_joint_t2t',
      catTitle: '第四组：激素减停负荷与关节达标组',
      unit: '分',
      decimals: 1,
      chartMode: 'discrete',
      discrete: true,
      changeMode: 'abs',
      color: '#4f46e5',
      ctcaeTerm: null,
      refNote: '离散量表（0–40 分，一图秀仅画离散圆点不连线）；临床非活动期（CID）参考 ≤1.0 分，低活动度 LDA 1.1–3.8 分'
    }
  ],

  TRIAL_SNAPSHOT_META: {
    snapshotDate: '2026-11-25',
    total: 72,
    chinaCount: 9,
    source: 'ClinicalTrials.gov API v2'
  },

  TRIAL_SAMPLES: [
    {
      recordId: 'CTGOV:NCT00642460',
      nctId: 'NCT00642460',
      title: 'A Study of Tocilizumab in Patients With Active Systemic Juvenile Idiopathic Arthritis (TENDER)',
      fullTitle: 'A Study of Tocilizumab in Patients With Active Systemic Juvenile Idiopathic Arthritis (TENDER)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'COMPLETED',
      phases: ['PHASE3'],
      conditions: ['Systemic Juvenile Idiopathic Arthritis'],
      interventions: ['Tocilizumab'],
      countries: ['United States', 'United Kingdom', 'Germany', 'France', 'Japan'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isSjiaSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT00642460',
      statusNote: 'COMPLETED（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT00426218',
      nctId: 'NCT00426218',
      title: 'Safety and Efficacy of Canakinumab in Patients With Systemic Juvenile Idiopathic Arthritis (sJIA)',
      fullTitle: 'Safety and Efficacy of Canakinumab in Patients With Systemic Juvenile Idiopathic Arthritis (sJIA)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'COMPLETED',
      phases: ['PHASE2'],
      conditions: ['Systemic Juvenile Idiopathic Arthritis'],
      interventions: ['Canakinumab'],
      countries: ['United States', 'Germany', 'Italy', 'Spain'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isSjiaSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT00426218',
      statusNote: 'COMPLETED（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT00339157',
      nctId: 'NCT00339157',
      title: 'Anakinra in Treating Patients With Systemic-Onset Juvenile Idiopathic Arthritis (ANAJIS)',
      fullTitle: 'Anakinra in Treating Patients With Systemic-Onset Juvenile Idiopathic Arthritis (ANAJIS)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'COMPLETED',
      phases: ['PHASE3'],
      conditions: ['Systemic Juvenile Idiopathic Arthritis'],
      interventions: ['Anakinra'],
      countries: ['France'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isSjiaSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT00339157',
      statusNote: 'COMPLETED（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    }
  ],

  profiles: [
    {
      id: 'sjia-lele',
      name: '乐乐（演示档案 A）',
      ageYears: 6,
      tag: '4岁起病持续型 sJIA · 既往 MAS 缓解后卡那单抗 q4w + 激素减停至 2.5 mg/d',
      headline: '4 岁起病，起病第 5 个月曾发生急性 MAS（铁蛋白峰值 14,800 ng/mL、血小板 92 ×10⁹/L）经 IVMP+CsA+阿那白滞素抢救缓解；现卡那单抗 4 mg/kg q4w 维持，泼尼松已减至 2.5 mg/d',
      anchorDate: '2025-11-10',
      anchorLabel: '既往 MAS 抢救缓解后卡那单抗维持与激素减停起点',
      actionPlan: '【主治医生原话照录】1）卡那单抗 4mg/kg 每 4 周皮下注射维持；2）泼尼松 2.5mg/d 稳定 4 周后复查铁蛋白、血小板、FIB、AST 评估进一步减停，严禁自行骤停；3）若出现持续高热不退或精神萎靡立即急诊查 MAS 五项；4）生物制剂期禁打减毒活疫苗。',
      isDemo: true,
      clinicalProfile: {
        reportDate: '2025-11-10',
        onsetAgeText: '4.0 岁（学龄前期起病）',
        clinicalPhenotypeText: '持续活动型（Persistent sJIA · 既往合并 1 次急性 MAS）',
        subtypeLabel: '4岁起病 · 持续型 · 既往MAS缓解后IL-1β维持',
        systemicFeaturesText: '每日午后弛张高热 39.8°C、热起疹出鲑鱼粉色斑丘疹、双腕双膝踝关节肿痛、少量心包积液',
        biologicHistoryText: '急性 MAS 期曾用阿那白滞素（Anakinra）阻断风暴，稳定后桥接卡那单抗（Canakinumab）4mg/kg q4w；无输液超敏',
        priorMasHistoryText: '2025-10 合并甲型流感诱发急性 MAS（铁蛋白 14,800 ng/mL、PLT 92、FIB 1.85 g/L、AST 186 U/L、TG 248 mg/dL），经 IVMP 冲击+CsA+阿那白滞素抢救缓解',
        sjiaLdStatusText: '筛查未见异常（无杵状指，居家静息 SpO₂ 99%，夜间睡眠 SpO₂ 98%）',
        geneticsMarrowNote: '2025-05 骨髓穿刺细胞学排除急性白血病与神经母细胞瘤；原发性 HLH 基因（PRF1/UNC13D/STX11）阴性',
        vaccineInfectionNote: 'T-SPOT 及乙肝筛查阴性；生物制剂与激素维持期严禁接种麻腮风、水痘等减毒活疫苗',
        testingOrg: '国家儿童医学中心风湿免疫科',
        reportRef: 'SJIA-DEMO-A-2025'
      },
      treatments: [
        {
          id: 'tr-a1',
          courseKind: 'ivmp_mas',
          title: 'MAS 甲泼尼龙冲击+CsA+阿那白滞素',
          regimenText: '甲泼尼龙 20mg/kg/d IV × 3d + 环孢素A 4mg/kg/d + 阿那白滞素 4mg/kg/d SC',
          startDate: '2025-10-12',
          endDate: '2025-11-09',
          sessionCount: 3,
          cycleCount: 1,
          cumulativeNote: '急性 MAS PICU 抢救后体温与铁蛋白回落',
          statusText: '已完成',
          org: '儿科风湿免疫科 / PICU',
          note: '甲流诱发 MAS 紧急阻断'
        },
        {
          id: 'tr-a2',
          courseKind: 'steroid_taper',
          title: '泼尼松口服阶梯减停',
          regimenText: '醋酸泼尼松 30mg/d → 15mg/d → 10mg/d → 5mg/d → 2.5mg/d 阶梯减量',
          startDate: '2025-11-10',
          endDate: null,
          sessionCount: null,
          cycleCount: 12,
          cumulativeNote: '已核对：连续用药>2周严禁自行骤停；同步补钙+维生素D3',
          statusText: '减停中',
          org: '儿科风湿免疫门诊',
          note: '目标在卡那单抗护航下逐步停用激素'
        },
        {
          id: 'tr-a3',
          courseKind: 'canakinumab',
          title: '卡那单抗 4mg/kg q4w',
          regimenText: 'Canakinumab（Ilaris）4mg/kg（80mg）每 4 周皮下注射',
          startDate: '2025-11-18',
          endDate: null,
          sessionCount: 13,
          cycleCount: 13,
          cumulativeNote: '已核对：生物制剂期禁打减毒活疫苗；感染时仍需紧盯铁蛋白与血小板',
          statusText: '维持随访中',
          org: '儿科风湿免疫日间病房',
          note: '耐受良好，注射部位无明显红肿'
        }
      ],
      labs: [
        { id: 'la-1', metricKey: 'FERRITIN', date: '2025-10-12', carePhase: 'MAS抢救期', value: 14800, unit: 'ng/mL', refLow: 15, refHigh: 150, method: '化学发光免疫分析', org: '本院检验科', note: 'MAS 急性期峰值，满足 Ravelli >684 主门禁' },
        { id: 'la-2', metricKey: 'FERRITIN', date: '2025-11-10', carePhase: '激素阶梯减停期', value: 640, unit: 'ng/mL', refLow: 15, refHigh: 150, method: '化学发光免疫分析', org: '本院检验科' },
        { id: 'la-3', metricKey: 'FERRITIN', date: '2026-02-15', carePhase: '激素阶梯减停期', value: 285, unit: 'ng/mL', refLow: 15, refHigh: 150, method: '化学发光免疫分析', org: '本院检验科' },
        { id: 'la-4', metricKey: 'FERRITIN', date: '2026-06-20', carePhase: '长期达标随访期', value: 192, unit: 'ng/mL', refLow: 15, refHigh: 150, method: '化学发光免疫分析', org: '本院检验科' },
        { id: 'la-5', metricKey: 'FERRITIN', date: '2026-11-18', carePhase: '长期达标随访期', value: 168, unit: 'ng/mL', refLow: 15, refHigh: 150, method: '化学发光免疫分析', org: '本院检验科' },

        { id: 'la-6', metricKey: 'AST', date: '2025-10-12', carePhase: 'MAS抢救期', value: 186, unit: 'U/L', refLow: 10, refHigh: 40, method: '速率法', org: '本院检验科', note: 'MAS 肝细胞溶解期升高' },
        { id: 'la-7', metricKey: 'AST', date: '2025-11-10', carePhase: '激素阶梯减停期', value: 44, unit: 'U/L', refLow: 10, refHigh: 40, method: '速率法', org: '本院检验科' },
        { id: 'la-8', metricKey: 'AST', date: '2026-02-15', carePhase: '激素阶梯减停期', value: 32, unit: 'U/L', refLow: 10, refHigh: 40, method: '速率法', org: '本院检验科' },
        { id: 'la-9', metricKey: 'AST', date: '2026-06-20', carePhase: '长期达标随访期', value: 28, unit: 'U/L', refLow: 10, refHigh: 40, method: '速率法', org: '本院检验科' },
        { id: 'la-10', metricKey: 'AST', date: '2026-11-18', carePhase: '长期达标随访期', value: 26, unit: 'U/L', refLow: 10, refHigh: 40, method: '速率法', org: '本院检验科' },

        { id: 'la-11', metricKey: 'PLATELET', date: '2025-10-12', carePhase: 'MAS抢救期', value: 92, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析', org: '本院检验科', note: '由基线 460 断崖跌至 92（MAS 消耗性下降）' },
        { id: 'la-12', metricKey: 'PLATELET', date: '2025-11-10', carePhase: '激素阶梯减停期', value: 245, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析', org: '本院检验科' },
        { id: 'la-13', metricKey: 'PLATELET', date: '2026-02-15', carePhase: '激素阶梯减停期', value: 310, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析', org: '本院检验科' },
        { id: 'la-14', metricKey: 'PLATELET', date: '2026-06-20', carePhase: '长期达标随访期', value: 288, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析', org: '本院检验科' },
        { id: 'la-15', metricKey: 'PLATELET', date: '2026-11-18', carePhase: '长期达标随访期', value: 295, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析', org: '本院检验科' },

        { id: 'la-16', metricKey: 'FIBRINOGEN', date: '2025-10-12', carePhase: 'MAS抢救期', value: 1.85, unit: 'g/L', refLow: 2.0, refHigh: 4.0, method: 'Clauss法凝血', org: '本院检验科', note: 'MAS 纤溶消耗 ≤3.60 g/L' },
        { id: 'la-17', metricKey: 'FIBRINOGEN', date: '2025-11-10', carePhase: '激素阶梯减停期', value: 2.90, unit: 'g/L', refLow: 2.0, refHigh: 4.0, method: 'Clauss法凝血', org: '本院检验科' },
        { id: 'la-18', metricKey: 'FIBRINOGEN', date: '2026-02-15', carePhase: '激素阶梯减停期', value: 3.35, unit: 'g/L', refLow: 2.0, refHigh: 4.0, method: 'Clauss法凝血', org: '本院检验科' },
        { id: 'la-19', metricKey: 'FIBRINOGEN', date: '2026-06-20', carePhase: '长期达标随访期', value: 3.20, unit: 'g/L', refLow: 2.0, refHigh: 4.0, method: 'Clauss法凝血', org: '本院检验科' },
        { id: 'la-20', metricKey: 'FIBRINOGEN', date: '2026-11-18', carePhase: '长期达标随访期', value: 3.12, unit: 'g/L', refLow: 2.0, refHigh: 4.0, method: 'Clauss法凝血', org: '本院检验科' },

        { id: 'la-21', metricKey: 'CRP', date: '2025-10-12', carePhase: 'MAS抢救期', value: 112.0, unit: 'mg/L', refLow: 0, refHigh: 8.0, method: '免疫比浊法', org: '本院检验科' },
        { id: 'la-22', metricKey: 'CRP', date: '2025-11-10', carePhase: '激素阶梯减停期', value: 9.4, unit: 'mg/L', refLow: 0, refHigh: 8.0, method: '免疫比浊法', org: '本院检验科' },
        { id: 'la-23', metricKey: 'CRP', date: '2026-02-15', carePhase: '激素阶梯减停期', value: 3.2, unit: 'mg/L', refLow: 0, refHigh: 8.0, method: '免疫比浊法', org: '本院检验科' },
        { id: 'la-24', metricKey: 'CRP', date: '2026-06-20', carePhase: '长期达标随访期', value: 2.1, unit: 'mg/L', refLow: 0, refHigh: 8.0, method: '免疫比浊法', org: '本院检验科' },
        { id: 'la-25', metricKey: 'CRP', date: '2026-11-18', carePhase: '长期达标随访期', value: 1.8, unit: 'mg/L', refLow: 0, refHigh: 8.0, method: '免疫比浊法', org: '本院检验科' },

        { id: 'la-26', metricKey: 'MAX_TEMP', date: '2025-10-12', carePhase: 'MAS抢救期', value: 39.8, unit: '°C', refLow: 36.0, refHigh: 37.3, method: '住院腋温', org: '本院儿科病房' },
        { id: 'la-27', metricKey: 'MAX_TEMP', date: '2025-11-10', carePhase: '激素阶梯减停期', value: 37.1, unit: '°C', refLow: 36.0, refHigh: 37.3, method: '居家耳温', org: '家长自录' },
        { id: 'la-28', metricKey: 'MAX_TEMP', date: '2026-02-15', carePhase: '激素阶梯减停期', value: 36.8, unit: '°C', refLow: 36.0, refHigh: 37.3, method: '居家耳温', org: '家长自录' },
        { id: 'la-29', metricKey: 'MAX_TEMP', date: '2026-06-20', carePhase: '长期达标随访期', value: 36.6, unit: '°C', refLow: 36.0, refHigh: 37.3, method: '居家耳温', org: '家长自录' },
        { id: 'la-30', metricKey: 'MAX_TEMP', date: '2026-11-18', carePhase: '长期达标随访期', value: 36.7, unit: '°C', refLow: 36.0, refHigh: 37.3, method: '居家耳温', org: '家长自录' },

        { id: 'la-31', metricKey: 'STEROID_DOSE', date: '2025-10-12', carePhase: 'MAS抢救期', value: 30.0, unit: 'mg/d', refLow: 0, refHigh: 0, method: '泼尼松等效折算', org: '儿科风湿医嘱' },
        { id: 'la-32', metricKey: 'STEROID_DOSE', date: '2025-11-10', carePhase: '激素阶梯减停期', value: 15.0, unit: 'mg/d', refLow: 0, refHigh: 0, method: '泼尼松等效折算', org: '儿科风湿医嘱' },
        { id: 'la-33', metricKey: 'STEROID_DOSE', date: '2026-02-15', carePhase: '激素阶梯减停期', value: 7.5, unit: 'mg/d', refLow: 0, refHigh: 0, method: '泼尼松等效折算', org: '儿科风湿医嘱' },
        { id: 'la-34', metricKey: 'STEROID_DOSE', date: '2026-06-20', carePhase: '长期达标随访期', value: 5.0, unit: 'mg/d', refLow: 0, refHigh: 0, method: '泼尼松等效折算', org: '儿科风湿医嘱' },
        { id: 'la-35', metricKey: 'STEROID_DOSE', date: '2026-11-18', carePhase: '长期达标随访期', value: 2.5, unit: 'mg/d', refLow: 0, refHigh: 0, method: '泼尼松等效折算', org: '儿科风湿医嘱' },

        { id: 'la-36', metricKey: 'JADAS_SCORE', date: '2025-10-12', carePhase: 'MAS抢救期', value: 18.5, unit: '分', refLow: 0, refHigh: 1.0, method: '门诊复合量表', org: '儿科风湿门诊' },
        { id: 'la-37', metricKey: 'JADAS_SCORE', date: '2026-02-15', carePhase: '激素阶梯减停期', value: 3.2, unit: '分', refLow: 0, refHigh: 1.0, method: '门诊复合量表', org: '儿科风湿门诊' },
        { id: 'la-38', metricKey: 'JADAS_SCORE', date: '2026-06-20', carePhase: '长期达标随访期', value: 1.8, unit: '分', refLow: 0, refHigh: 1.0, method: '门诊复合量表', org: '儿科风湿门诊' },
        { id: 'la-39', metricKey: 'JADAS_SCORE', date: '2026-11-18', carePhase: '长期达标随访期', value: 1.5, unit: '分', refLow: 0, refHigh: 1.0, method: '门诊复合量表', org: '儿科风湿门诊' }
      ],
      masSafetyLogs: [
        {
          id: 'mas-a1',
          loggedOn: '2025-10-12',
          peakTempC: 39.8,
          ferritinNgMl: 14800,
          platelet10e9: 92,
          fibrinogenGL: 1.85,
          astUL: 186,
          triglyceridesMgDl: 248,
          persistentFeverFlag: 1,
          tociMaskConfirmed: 1,
          emergencyNote: '甲流诱发弛张热转持续稽留高热，满足 Ravelli 2016 MAS 五项警戒线，急诊收入 PICU 行 IVMP 冲击+CsA+阿那白滞素抢救。'
        },
        {
          id: 'mas-a2',
          loggedOn: '2026-11-18',
          peakTempC: 36.7,
          ferritinNgMl: 168,
          platelet10e9: 295,
          fibrinogenGL: 3.12,
          astUL: 26,
          triglyceridesMgDl: 108,
          persistentFeverFlag: 0,
          tociMaskConfirmed: 1,
          emergencyNote: '门诊复查铁蛋白、血小板、FIB、AST、TG 均平稳，无发热及瘀点。'
        }
      ],
      sjiaLdLogs: [
        {
          id: 'ld-a1',
          loggedOn: '2026-11-18',
          spo2RestingPct: 99,
          spo2SleepPct: 98,
          clubbingObservedFlag: 0,
          eosinophilDressFlag: 0,
          hrctEchoNote: '甲床角度正常（Schamroth 菱形窗存在），无呼吸急促与肺动脉压异常提示。',
          org: '居家指夹脉氧仪 + 门诊查体'
        }
      ],
      steroidTaperLogs: [
        {
          id: 'st-a1',
          assessedOn: '2026-11-18',
          prednisoneEqMgD: 2.5,
          heightCm: 115.4,
          weightKg: 21.0,
          taperGuardConfirmed: 1,
          boneEyeNote: '每日补充碳酸钙 D3；眼科裂隙灯与眼压正常（无后囊下白内障）。',
          org: '儿科风湿免疫门诊'
        }
      ],
      biologicInfusionLogs: [
        {
          id: 'bio-a1',
          loggedOn: '2026-11-12',
          biologicAgent: '卡那单抗（Canakinumab）',
          doseScheduleNote: '80mg (4mg/kg) q4w 皮下注射第 13 剂',
          infusionReactionFlag: 0,
          liveVaccineGuard: 1,
          safetyLabNote: '中性粒细胞 3.4×10⁹/L，ALT/AST 正常；已核对禁接种麻腮风、水痘等活疫苗。'
        }
      ],
      jointImaging: [
        {
          id: 'img-a1',
          assessedOn: '2026-09-15',
          modalityLabel: '关节肌骨超声',
          targetSite: '双腕、双膝、双踝关节',
          findingSummary: '滑膜轻度增厚较前明显消退，未见明显关节腔积液及多普勒血流信号。',
          imagingNoteVerbatim: '双腕及双膝滑膜厚度正常高值，无活动性滑膜炎超声征象。',
          scanOrg: '本院超声科'
        }
      ],
      meds: [
        { id: 'med-a1', name: '卡那单抗（Ilaris）', schedule: '80mg 每 4 周皮下注射', since: '2025-11-18', note: '严禁接种减毒活疫苗' },
        { id: 'med-a2', name: '醋酸泼尼松片', schedule: '2.5mg qd 晨顿服（阶梯减停中）', since: '2026-10-20', note: '严禁自行骤停' },
        { id: 'med-a3', name: '碳酸钙 D3 颗粒', schedule: '1 袋 qd 随餐', since: '2025-11-10', note: '激素期骨保护' }
      ],
      visitPrep: [
        { id: 'vp-a1', itemKind: 'question', content: '目前泼尼松 2.5mg/d 已稳定 4 周，本次铁蛋白 168、PLT 295，是否可以评估隔日减量至停药？', sourceRef: '激素阶梯减停评估', selectedForExport: true, addedOn: '2026-11-20', answered: false },
        { id: 'vp-a2', itemKind: 'checklist', content: '携带近 1 个月居家晨晚最高体温记录与指脉氧 SpO₂ 记录（98%–99%）。', sourceRef: '热型与 sJIA-LD 筛查', selectedForExport: true, addedOn: '2026-11-22', answered: false }
      ],
      feelings: [
        { id: 'feel-a1', kind: 'mas_anxiety', notedOn: '2026-11-15', topic: '冬季流感季防 MAS 焦虑', body: '去年就是甲流诱发了 MAS 进抢救室，今年冬天班里有同学发烧就非常紧张，每天睡前都要再量一次体温和血氧才放心。', author: '乐乐妈妈', private: true }
      ],
      reports: [
        { id: 'rep-a1', title: '2025-10 PICU 急性 MAS 抢救出院小结', kind: '出院小结与骨穿鉴别', reportedOn: '2025-11-09', sourceState: '原件已登记', keyFinding: '符合 Ravelli 2016 MAS 诊断标准（铁蛋白 14,800、PLT 92、FIB 1.85、AST 186、TG 248），经 IVMP+CsA+阿那白滞素抢救缓解。' },
        { id: 'rep-a2', title: '2026-11 门诊复查铁蛋白/血象/凝血五项', kind: '铁蛋白与凝血MAS复查', reportedOn: '2026-11-18', sourceState: '原件已登记', keyFinding: 'FERRITIN 168 ng/mL，PLT 295 ×10⁹/L，FIB 3.12 g/L，AST 26 U/L，CRP 1.8 mg/L。' }
      ],
      docs: [
        { id: 'doc-a1', name: '骨髓穿刺细胞学及 pHLH 基因阴性报告.pdf', docType: '出院与鉴别原件', docDate: '2025-05-20', state: '已核对' },
        { id: 'doc-a2', name: '2026-11-18 铁蛋白与凝血复查单.pdf', docType: '化验原件', docDate: '2026-11-18', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-a1', name: '国家儿童医学中心（示范医院）', dept: '儿科风湿免疫科 / PICU', contact: '门诊随访组', ver: 1 }
      ],
      savedTrials: ['NCT00426218', 'NCT00339157']
    },
    {
      id: 'sjia-duoduo',
      name: '朵朵（演示档案 B）',
      ageYears: 11,
      tag: '1.8岁幼儿起病持续多关节型 · 托珠单抗 q2w + MTX qw · sJIA-LD 重点筛查',
      headline: '1.8 岁（<2 岁）幼儿起病并携带 HLA-DRB1*15:01；现托珠单抗 8 mg/kg q2w + MTX 10 mg qw + 泼尼松 5 mg/d；CRP 长期 <1 mg/L（药理屏蔽），需紧盯铁蛋白（近期 420 ng/mL）与指脉氧/杵状指筛查 sJIA-LD',
      anchorDate: '2024-03-01',
      anchorLabel: '托珠单抗 q2w 联合 MTX 随访起点',
      actionPlan: '【主治医生原话照录】1）托珠单抗 8mg/kg q2w IV + MTX 10mg 每周一次（次日叶酸 5mg）；2）因托珠单抗屏蔽发热与 CRP，任何感染或铁蛋白升至 >400 需结合血小板、FIB、AST 评估隐匿 MAS；3）<2岁起病且 HLA-DRB1*15:01 阳性，每次随访查指端杵状指与静息/睡眠 SpO₂，必要时复查胸部 HRCT。',
      isDemo: true,
      clinicalProfile: {
        reportDate: '2024-03-01',
        onsetAgeText: '1.8 岁（<2 岁婴幼儿期起病 · sJIA-LD 高关注人群）',
        clinicalPhenotypeText: '多相复发转持续多关节型（累及双腕、双髋及右侧颞下颌关节 TMJ）',
        subtypeLabel: '1.8岁起病 · 多关节型 · 托珠单抗+MTX · sJIA-LD重点筛查',
        systemicFeaturesText: '幼儿期弛张高热、鲑鱼粉皮疹起病，现转为双腕/双髋/右侧 TMJ 慢性多关节炎',
        biologicHistoryText: '托珠单抗（Tocilizumab）8mg/kg q2w 静脉输注；第 3 次输注曾有一过性面红皮疹，预处理后耐受',
        priorMasHistoryText: '曾有 1 次亚临床/隐匿性 MAS 倾向（发热不明显，铁蛋白曾升至 980 ng/mL、血小板由 520 降至 190）',
        sjiaLdStatusText: '高关注筛查期（<2 岁起病 + HLA-DRB1*15:01；定期监测 Schamroth 窗与静息/睡眠 SpO₂ 97%–98%）',
        geneticsMarrowNote: '外院免疫基因检测原话记载携带 HLA-DRB1*15:01 等位基因；骨穿排除血液系统肿瘤',
        vaccineInfectionNote: 'T-SPOT 阴性；托珠单抗 + MTX + 激素期间严禁接种一切减毒活疫苗',
        testingOrg: '儿童风湿免疫多学科中心',
        reportRef: 'SJIA-DEMO-B-2024'
      },
      treatments: [
        {
          id: 'tr-b1',
          courseKind: 'tocilizumab',
          title: '托珠单抗 8mg/kg q2w',
          regimenText: 'Tocilizumab（雅美罗）8mg/kg 每 2 周静脉输注',
          startDate: '2024-03-01',
          endDate: null,
          sessionCount: 42,
          cycleCount: 42,
          cumulativeNote: '已核对：托珠单抗直接抑制 IL-6R，可使发热与 CRP 呈药理性假阴性',
          statusText: '进行中',
          org: '儿科风湿免疫输液中心',
          note: '紧盯铁蛋白、血小板与输液反应'
        },
        {
          id: 'tr-b2',
          courseKind: 'mtx',
          title: '甲氨蝶呤 10mg qw + 叶酸',
          regimenText: 'Methotrexate 10mg 每周 1 次口服（次日叶酸 5mg）',
          startDate: '2024-04-15',
          endDate: null,
          sessionCount: null,
          cycleCount: 130,
          cumulativeNote: '铁律：每周仅服 1 次（绝不可每日服用）',
          statusText: '维持随访中',
          org: '儿科风湿免疫门诊'
        },
        {
          id: 'tr-b3',
          courseKind: 'steroid_taper',
          title: '泼尼松 5mg/d 维持减停',
          regimenText: '醋酸泼尼松 5.0mg qd（拟随关节与铁蛋白稳定再下调）',
          startDate: '2024-03-01',
          endDate: null,
          sessionCount: null,
          cycleCount: 32,
          cumulativeNote: '严禁自行骤停激素',
          statusText: '减停中',
          org: '儿科风湿免疫门诊'
        }
      ],
      labs: [
        { id: 'lb-1', metricKey: 'FERRITIN', date: '2025-12-10', carePhase: '生物制剂诱导期', value: 240, unit: 'ng/mL', refLow: 15, refHigh: 150, method: '化学发光免疫分析', org: '本院检验科' },
        { id: 'lb-2', metricKey: 'FERRITIN', date: '2026-04-12', carePhase: '长期达标随访期', value: 310, unit: 'ng/mL', refLow: 15, refHigh: 150, method: '化学发光免疫分析', org: '本院检验科' },
        { id: 'lb-3', metricKey: 'FERRITIN', date: '2026-08-18', carePhase: '长期达标随访期', value: 355, unit: 'ng/mL', refLow: 15, refHigh: 150, method: '化学发光免疫分析', org: '本院检验科' },
        { id: 'lb-4', metricKey: 'FERRITIN', date: '2026-11-20', carePhase: '长期达标随访期', value: 420, unit: 'ng/mL', refLow: 15, refHigh: 150, method: '化学发光免疫分析', org: '本院检验科', note: 'CRP 仍 <1，但铁蛋白轻度抬升需复诊对比' },

        { id: 'lb-5', metricKey: 'AST', date: '2025-12-10', carePhase: '生物制剂诱导期', value: 30, unit: 'U/L', refLow: 10, refHigh: 40, method: '速率法', org: '本院检验科' },
        { id: 'lb-6', metricKey: 'AST', date: '2026-04-12', carePhase: '长期达标随访期', value: 33, unit: 'U/L', refLow: 10, refHigh: 40, method: '速率法', org: '本院检验科' },
        { id: 'lb-7', metricKey: 'AST', date: '2026-08-18', carePhase: '长期达标随访期', value: 35, unit: 'U/L', refLow: 10, refHigh: 40, method: '速率法', org: '本院检验科' },
        { id: 'lb-8', metricKey: 'AST', date: '2026-11-20', carePhase: '长期达标随访期', value: 38, unit: 'U/L', refLow: 10, refHigh: 40, method: '速率法', org: '本院检验科' },

        { id: 'lb-9', metricKey: 'PLATELET', date: '2025-12-10', carePhase: '生物制剂诱导期', value: 340, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析', org: '本院检验科' },
        { id: 'lb-10', metricKey: 'PLATELET', date: '2026-04-12', carePhase: '长期达标随访期', value: 290, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析', org: '本院检验科' },
        { id: 'lb-11', metricKey: 'PLATELET', date: '2026-08-18', carePhase: '长期达标随访期', value: 255, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析', org: '本院检验科' },
        { id: 'lb-12', metricKey: 'PLATELET', date: '2026-11-20', carePhase: '长期达标随访期', value: 210, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析', org: '本院检验科', note: '呈缓降趋势，密切对比 181 警戒线' },

        { id: 'lb-13', metricKey: 'FIBRINOGEN', date: '2025-12-10', carePhase: '生物制剂诱导期', value: 3.10, unit: 'g/L', refLow: 2.0, refHigh: 4.0, method: 'Clauss法凝血', org: '本院检验科' },
        { id: 'lb-14', metricKey: 'FIBRINOGEN', date: '2026-04-12', carePhase: '长期达标随访期', value: 2.95, unit: 'g/L', refLow: 2.0, refHigh: 4.0, method: 'Clauss法凝血', org: '本院检验科' },
        { id: 'lb-15', metricKey: 'FIBRINOGEN', date: '2026-08-18', carePhase: '长期达标随访期', value: 2.80, unit: 'g/L', refLow: 2.0, refHigh: 4.0, method: 'Clauss法凝血', org: '本院检验科' },
        { id: 'lb-16', metricKey: 'FIBRINOGEN', date: '2026-11-20', carePhase: '长期达标随访期', value: 2.65, unit: 'g/L', refLow: 2.0, refHigh: 4.0, method: 'Clauss法凝血', org: '本院检验科' },

        { id: 'lb-17', metricKey: 'CRP', date: '2025-12-10', carePhase: '生物制剂诱导期', value: 0.6, unit: 'mg/L', refLow: 0, refHigh: 8.0, method: '免疫比浊法', org: '本院检验科', note: '托珠单抗药理屏蔽，CRP 维持 <1' },
        { id: 'lb-18', metricKey: 'CRP', date: '2026-04-12', carePhase: '长期达标随访期', value: 0.5, unit: 'mg/L', refLow: 0, refHigh: 8.0, method: '免疫比浊法', org: '本院检验科' },
        { id: 'lb-19', metricKey: 'CRP', date: '2026-08-18', carePhase: '长期达标随访期', value: 0.8, unit: 'mg/L', refLow: 0, refHigh: 8.0, method: '免疫比浊法', org: '本院检验科' },
        { id: 'lb-20', metricKey: 'CRP', date: '2026-11-20', carePhase: '长期达标随访期', value: 0.7, unit: 'mg/L', refLow: 0, refHigh: 8.0, method: '免疫比浊法', org: '本院检验科' },

        { id: 'lb-21', metricKey: 'MAX_TEMP', date: '2025-12-10', carePhase: '生物制剂诱导期', value: 36.8, unit: '°C', refLow: 36.0, refHigh: 37.3, method: '居家耳温', org: '家长自录' },
        { id: 'lb-22', metricKey: 'MAX_TEMP', date: '2026-04-12', carePhase: '长期达标随访期', value: 36.9, unit: '°C', refLow: 36.0, refHigh: 37.3, method: '居家耳温', org: '家长自录' },
        { id: 'lb-23', metricKey: 'MAX_TEMP', date: '2026-08-18', carePhase: '长期达标随访期', value: 37.0, unit: '°C', refLow: 36.0, refHigh: 37.3, method: '居家耳温', org: '家长自录' },
        { id: 'lb-24', metricKey: 'MAX_TEMP', date: '2026-11-20', carePhase: '长期达标随访期', value: 37.1, unit: '°C', refLow: 36.0, refHigh: 37.3, method: '居家耳温', org: '家长自录' },

        { id: 'lb-25', metricKey: 'STEROID_DOSE', date: '2025-12-10', carePhase: '生物制剂诱导期', value: 10.0, unit: 'mg/d', refLow: 0, refHigh: 0, method: '泼尼松等效折算', org: '儿科风湿医嘱' },
        { id: 'lb-26', metricKey: 'STEROID_DOSE', date: '2026-04-12', carePhase: '长期达标随访期', value: 7.5, unit: 'mg/d', refLow: 0, refHigh: 0, method: '泼尼松等效折算', org: '儿科风湿医嘱' },
        { id: 'lb-27', metricKey: 'STEROID_DOSE', date: '2026-08-18', carePhase: '长期达标随访期', value: 5.0, unit: 'mg/d', refLow: 0, refHigh: 0, method: '泼尼松等效折算', org: '儿科风湿医嘱' },
        { id: 'lb-28', metricKey: 'STEROID_DOSE', date: '2026-11-20', carePhase: '长期达标随访期', value: 5.0, unit: 'mg/d', refLow: 0, refHigh: 0, method: '泼尼松等效折算', org: '儿科风湿医嘱' },

        { id: 'lb-29', metricKey: 'JADAS_SCORE', date: '2025-12-10', carePhase: '生物制剂诱导期', value: 9.5, unit: '分', refLow: 0, refHigh: 1.0, method: '门诊复合量表', org: '儿科风湿门诊' },
        { id: 'lb-30', metricKey: 'JADAS_SCORE', date: '2026-04-12', carePhase: '长期达标随访期', value: 7.2, unit: '分', refLow: 0, refHigh: 1.0, method: '门诊复合量表', org: '儿科风湿门诊' },
        { id: 'lb-31', metricKey: 'JADAS_SCORE', date: '2026-08-18', carePhase: '长期达标随访期', value: 6.4, unit: '分', refLow: 0, refHigh: 1.0, method: '门诊复合量表', org: '儿科风湿门诊' },
        { id: 'lb-32', metricKey: 'JADAS_SCORE', date: '2026-11-20', carePhase: '长期达标随访期', value: 6.0, unit: '分', refLow: 0, refHigh: 1.0, method: '门诊复合量表', org: '儿科风湿门诊' }
      ],
      masSafetyLogs: [
        {
          id: 'mas-b1',
          loggedOn: '2026-11-20',
          peakTempC: 37.1,
          ferritinNgMl: 420,
          platelet10e9: 210,
          fibrinogenGL: 2.65,
          astUL: 38,
          triglyceridesMgDl: 142,
          persistentFeverFlag: 0,
          tociMaskConfirmed: 1,
          emergencyNote: '托珠单抗期间 CRP=0.7mg/L 呈假阴性，但铁蛋白 420 且血小板缓降至 210，已约本周复诊核对。'
        }
      ],
      sjiaLdLogs: [
        {
          id: 'ld-b1',
          loggedOn: '2026-11-20',
          spo2RestingPct: 98,
          spo2SleepPct: 97,
          clubbingObservedFlag: 0,
          eosinophilDressFlag: 0,
          hrctEchoNote: '2026-06 胸部 HRCT 未见铺路石征及间质增厚；持续每月指端对合拍照留档。',
          org: '儿科呼吸与风湿联合随访'
        }
      ],
      steroidTaperLogs: [
        {
          id: 'st-b1',
          assessedOn: '2026-11-20',
          prednisoneEqMgD: 5.0,
          heightCm: 142.0,
          weightKg: 35.5,
          taperGuardConfirmed: 1,
          boneEyeNote: '口服钙+维D；每 6 个月眼科裂隙灯随访正常；TMJ 颞下颌关节 MRI 年度随访中。',
          org: '儿科风湿免疫门诊'
        }
      ],
      biologicInfusionLogs: [
        {
          id: 'bio-b1',
          loggedOn: '2026-11-14',
          biologicAgent: '托珠单抗（Tocilizumab）',
          doseScheduleNote: '8mg/kg q2w IV 输注 + MTX 10mg qw',
          infusionReactionFlag: 0,
          liveVaccineGuard: 1,
          safetyLabNote: '本次输注平稳；已核对禁打减毒活疫苗。'
        }
      ],
      jointImaging: [
        {
          id: 'img-b1',
          assessedOn: '2026-08-25',
          modalityLabel: '颞下颌关节(TMJ)及双髋增强MRI',
          targetSite: '右侧 TMJ 及双侧髋关节',
          findingSummary: '右侧 TMJ 轻度滑膜强化，较去年略减轻；双髋关节间隙正常。',
          imagingNoteVerbatim: '右侧颞下颌关节少量积液及轻度滑膜强化，建议继续生物制剂联合局部理疗随访。',
          scanOrg: '本院放射科'
        }
      ],
      meds: [
        { id: 'med-b1', name: '托珠单抗（雅美罗）', schedule: '8mg/kg 每 2 周静脉输注', since: '2024-03-01', note: '掩盖发热与 CRP，感染时需重点查铁蛋白与血象' },
        { id: 'med-b2', name: '甲氨蝶呤片（MTX）', schedule: '10mg 每周 1 次（周六晚），周日叶酸 5mg', since: '2024-04-15', note: '严禁每日服用' },
        { id: 'med-b3', name: '醋酸泼尼松片', schedule: '5.0mg qd 晨顿服', since: '2026-08-18', note: '严禁自行骤停' }
      ],
      visitPrep: [
        { id: 'vp-b1', itemKind: 'question', content: '孩子正在用托珠单抗（CRP 0.7），但近两次铁蛋白从 310 升到 420、血小板从 290 降到 210，是否需要排查隐匿感染或亚临床 MAS？', sourceRef: '托珠单抗假阴性预警', selectedForExport: true, addedOn: '2026-11-21', answered: false },
        { id: 'vp-b2', itemKind: 'question', content: '携带 HLA-DRB1*15:01 且 <2岁起病，夜间 SpO₂ 97%，何时需要复查胸部 HRCT 与肺动脉压超声？', sourceRef: 'sJIA-LD 肺病筛查', selectedForExport: true, addedOn: '2026-11-21', answered: false }
      ],
      feelings: [
        { id: 'feel-b1', kind: 'steroid_stress', notedOn: '2026-11-19', topic: 'TMJ 关节炎与身高追赶担忧', body: '朵朵明年就要升初中了，担心长期 5mg 激素影响身高追赶，也担心托珠单抗掩盖症状让我们漏掉问题。', author: '朵朵爸爸', private: true }
      ],
      reports: [
        { id: 'rep-b1', title: '2026-06 胸部 HRCT 与心脏超声 sJIA-LD 基线筛查', kind: '胸部HRCT与心超', reportedOn: '2026-06-15', sourceState: '原件已登记', keyFinding: '双肺未见铺路石征及间质性改变，估测肺动脉压正常。' }
      ],
      docs: [
        { id: 'doc-b1', name: 'HLA-DRB1_15_01_免疫基因检测报告.pdf', docType: '免疫遗传原件', docDate: '2024-02-18', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-b1', name: '儿童风湿免疫多学科中心（示范医院）', dept: '儿科风湿免疫科 / 呼吸科', contact: '专病随访门诊', ver: 1 }
      ],
      savedTrials: ['NCT00642460']
    }
  ]
}
