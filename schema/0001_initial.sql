/* 全身型幼年特发性关节炎（sJIA · 小幼宝 SjiaPal · 罕见病 #74 / 国家目录 #436）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是家长/照护者视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * sJIA 数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分级/分期推算类、危险度类或入选资格类列名；
 *   B. 临床病程分型、骨穿排除血液肿瘤及 HLA-DRB1*15 等检测原话仅在原文照录字段保存，工作台绝不推算；
 *   C. FERRITIN、AST、PLATELET、FIBRINOGEN、CRP、MAX_TEMP、STEROID_DOSE 与 JADAS_SCORE 仅存客观数值与自带参考区间，不作自动诊断；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 4岁起病持续型 · 既往MAS缓解后卡那单抗维持 / 1.8岁起病 · 托珠单抗+MTX随访）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 确诊或生物制剂启治锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「既往 MAS 抢救缓解后卡那单抗维持与激素减停起点」「托珠单抗 q2w 联合 MTX 随访起点」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- mas_ferritin_liver / mas_paradox_coag / systemic_fever / steroid_joint_t2t
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（数值平滑曲线） / discrete（离散散点，如 JADAS_SCORE）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct（铁蛋白/CRP等百分比） / abs（体温/激素/JADAS绝对差值）
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE v5.0 条目（如 细胞因子释放综合征 / 血小板减少 / 转氨酶升高），无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

/* 全身炎症、MAS 预警与激素/关节活动度时序：可比组 = care_phase + method + org + unit，不做跨组合并 */
CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 初诊高热期 / MAS抢救期 / 生物制剂诱导期 / 激素阶梯减停期 / 长期达标随访期
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本，与 value 可并存或二选一
  unit          TEXT,
  ref_low       REAL,            -- 本张检验单自带参考下限
  ref_high      REAL,            -- 本张检验单自带参考上限
  method        TEXT,            -- 化学发光免疫分析 / 血细胞分析 / 凝血四项 / 居家腋温耳温 / 门诊复合量表
  org           TEXT,            -- 检验机构或「家长自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、sJIA 专属临床实体（7） ---------- */

/* 1. sJIA 起病特征、病程表型原话、生物制剂暴露、既往 MAS 与 sJIA-LD 筛查总表 */
CREATE TABLE IF NOT EXISTS sjia_clinical_profiles (
  id                       INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key              TEXT NOT NULL REFERENCES subjects(profile_key),
  report_date              TEXT,            -- 病历/出院小结登记日期
  onset_age_text           TEXT NOT NULL,   -- 如 1.8岁 (<2岁幼儿期重点关注) / 4.0岁
  clinical_phenotype_text  TEXT NOT NULL,   -- 单相型 / 多相复发型 / 持续活动型 / 初诊观察期（医生原话）
  systemic_features_text   TEXT,            -- 每日弛张高热(≥39°C) / 鲑鱼红皮疹 / 对称多关节炎 / 浆膜炎 / 肝脾淋巴结大
  biologic_history_text    TEXT,            -- 托珠单抗 / 阿那白滞素 / 卡那单抗 / 依马利尤单抗 / JAKi 及输液反应备注
  prior_mas_history_text   TEXT,            -- 既往 MAS 发作次数、峰值铁蛋白与诱因原话
  sjia_ld_status_text      TEXT,            -- sJIA-LD 肺病筛查状态（急性杵状指、静息/睡眠 SpO2、HRCT）
  genetics_marrow_note     TEXT,            -- 骨穿排除白血病/神经母细胞瘤及 HLA-DRB1*15 / pHLH 基因原话
  vaccine_infection_note   TEXT,            -- T-SPOT/乙肝筛查与减毒活疫苗禁忌状态原话
  testing_org              TEXT,
  report_ref               TEXT,
  is_private               INTEGER NOT NULL DEFAULT 0,
  ver                      INTEGER NOT NULL DEFAULT 1,
  superseded_by            INTEGER,
  created_on               TEXT
);

/* 2. 关节与全身影像随访记录（肌骨超声 / 髋腕颈椎TMJ MRI / 胸部HRCT / 心脏超声） */
CREATE TABLE IF NOT EXISTS joint_imaging_assessments (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on           TEXT NOT NULL,
  modality_label        TEXT NOT NULL,   -- 关节肌骨超声 / 髋或颞下颌关节MRI / 胸部高分辨CT(HRCT) / 心脏超声
  target_site           TEXT NOT NULL,   -- 双腕双膝踝 / 双髋关节 / 颈椎与TMJ / 肺实质与间质 / 心包与肺动脉压
  finding_summary       TEXT,            -- 滑膜增生、关节积液、骨髓水肿或胸膜下间隔增厚原话
  imaging_note_verbatim TEXT,            -- 影像科/超声科报告原话照录（不自动判定进展）
  scan_org              TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER,
  created_on            TEXT
);

/* 3. 生物制剂、激素桥接/减停、MAS 抢救与 csDMARDs 治疗历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- tocilizumab / anakinra / canakinumab / emapalumab / ivmp_mas / steroid_taper / mtx / cyclosporine / jak_inhibitor / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道，如 卡那单抗 q4w / 托珠单抗 q2w / 甲泼尼龙冲击 / 泼尼松减停）
  regimen_text     TEXT,              -- 完整方案或医嘱原话（如 Canakinumab 4mg/kg q4w；MTX 10mg qw）
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  session_count    INTEGER,           -- 冲击次数或累计输注/注射次数（无则 NULL）
  cycle_count      INTEGER,           -- 周期数
  cumulative_note  TEXT,              -- 安全核对备注（如 禁骤停激素 / 托珠单抗掩盖CRP / 禁打活疫苗）
  status_text      TEXT,              -- 已完成 / 进行中 / 减停中 / 维持随访中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. Ravelli 2016 MAS 预警与急诊安全日志 */
CREATE TABLE IF NOT EXISTS mas_safety_logs (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key            TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on              TEXT NOT NULL,
  peak_temp_c            REAL,            -- 最高体温（°C）
  ferritin_ng_ml         REAL,            -- 铁蛋白（ng/mL）
  platelet_10e9          REAL,            -- 血小板（×10^9/L）
  fibrinogen_g_l         REAL,            -- 纤维蛋白原（g/L）
  ast_u_l                REAL,            -- AST（U/L）
  triglycerides_mg_dl    REAL,            -- 甘油三酯（mg/dL）
  persistent_fever_flag  INTEGER DEFAULT 0, -- 是否由弛张热转为持续不退稽留热或伴精神萎靡/瘀点（0 否 / 1 是）
  toci_mask_confirmed    INTEGER DEFAULT 1, -- 已核对「托珠单抗可屏蔽发热与 CRP 假阴性」（1 是 / 0 待核对）
  emergency_note         TEXT,            -- 急诊/主治医生处置原话
  note                   TEXT,
  is_private             INTEGER NOT NULL DEFAULT 0,
  ver                    INTEGER NOT NULL DEFAULT 1,
  superseded_by          INTEGER
);

/* 5. sJIA-LD 肺病居家与专科筛查日志 */
CREATE TABLE IF NOT EXISTS sjia_ld_screen_logs (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key            TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on              TEXT NOT NULL,
  spo2_resting_pct       REAL,            -- 清醒静息指脉氧 SpO2（%）
  spo2_sleep_pct         REAL,            -- 夜间睡眠指脉氧 SpO2（%）
  clubbing_observed_flag INTEGER DEFAULT 0, -- 是否新见急性指（趾）杵状变或甲床红斑饱满（0 否 / 1 是）
  eosinophil_dress_flag  INTEGER DEFAULT 0, -- 是否出现生物制剂后嗜酸粒细胞升高/DRESS样超敏皮疹（0 否 / 1 是）
  hrct_echo_note         TEXT,            -- 胸部 HRCT 与心脏超声肺动脉压报告原话
  org                    TEXT,
  note                   TEXT,
  is_private             INTEGER NOT NULL DEFAULT 0,
  ver                    INTEGER NOT NULL DEFAULT 1,
  superseded_by          INTEGER
);

/* 6. 糖皮质激素减停与生长发育/眼科/骨保护日志 */
CREATE TABLE IF NOT EXISTS steroid_taper_logs (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key            TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on            TEXT NOT NULL,
  prednisone_eq_mg_d     REAL,            -- 泼尼松等效日剂量（mg/d）
  height_cm              REAL,            -- 身高（cm）
  weight_kg              REAL,            -- 体重（kg）
  taper_guard_confirmed  INTEGER DEFAULT 1, -- 已核对「严禁自行骤停糖皮质激素」（1 是 / 0 待核对）
  bone_eye_note          TEXT,            -- 钙+维D补充、双能骨密度及眼科裂隙灯/眼压随访原话
  org                    TEXT,
  note                   TEXT,
  is_private             INTEGER NOT NULL DEFAULT 0,
  ver                    INTEGER NOT NULL DEFAULT 1,
  superseded_by          INTEGER
);

/* 7. 生物制剂输注/注射安全与活疫苗禁忌日志 */
CREATE TABLE IF NOT EXISTS biologic_infusion_logs (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key            TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on              TEXT NOT NULL,
  biologic_agent         TEXT NOT NULL,   -- 托珠单抗 / 阿那白滞素 / 卡那单抗 / 依马利尤单抗 / MTX qw / 环孢素A
  dose_schedule_note     TEXT,            -- 实际给药剂量与间隔原话
  infusion_reaction_flag INTEGER DEFAULT 0, -- 是否出现输液超敏/注射部位剧烈红肿/血压波动（0 否 / 1 是）
  live_vaccine_guard     INTEGER DEFAULT 1, -- 已核对「免疫抑制期严禁接种减毒活疫苗」（1 是 / 0 待核对）
  safety_lab_note        TEXT,            -- 中性粒细胞、肝酶、血压（环孢素PRES排查）或结核筛查原话
  note                   TEXT,
  is_private             INTEGER NOT NULL DEFAULT 0,
  ver                    INTEGER NOT NULL DEFAULT 1,
  superseded_by          INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

/* 私密与心理感受日志（缺省 is_private=1，强隔离） */
CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / mas_anxiety / steroid_stress / school_family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 夜间测体温焦虑 / 激素减停反复担忧 / 生物制剂费用与跑院疲惫 / 校园防护沟通
  body          TEXT NOT NULL,
  author        TEXT,            -- 家长 / 患儿本人
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* 复诊准备条目与问题清单 */
CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 Ravelli MAS 预警 / 激素减量评估 / sJIA-LD 脉氧筛查）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

/* 临床试验匹配线索与本地收藏（pct 只在展示层计算） */
CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,          -- JSON 数组：逐条判据三态证据链
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

/* 家长/照护者看法（恒不为结论） */
CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（8） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 出院小结与骨穿鉴别 / 铁蛋白与凝血MAS复查 / 关节超声与MRI / 胸部HRCT与心超
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0, -- 核对采用才置 1；未采用不进事实层
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_sjia_clinical_profile ON sjia_clinical_profiles(profile_key, report_date);
CREATE INDEX IF NOT EXISTS idx_joint_imaging_profile ON joint_imaging_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_mas_safety_profile ON mas_safety_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_sjia_ld_screen_profile ON sjia_ld_screen_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_steroid_taper_profile ON steroid_taper_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_biologic_infusion_profile ON biologic_infusion_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
