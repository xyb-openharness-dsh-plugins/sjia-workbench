# 全身型幼年特发性关节炎（sJIA / MAS / Still 病）临床试验快照摘要（ClinicalTrials.gov API v2）

- **快照日期**：2026-11-25
- **拉取时间（UTC）**：2026-11-25T12:47:39.617Z
- **去重并过滤健康受试者/预防性疫苗后试验总条数**：72 条
- **含中国/港澳台研究中心试验**：9 条
- **健康受试者/预防性疫苗过滤**：已于入库阶段 100% 剔除（0 条残留），匹配引擎亦保留硬性排除规则（`pct: 0, tier: '硬性条件不满足'`）
- **数据来源**：ClinicalTrials.gov API v2 (`https://clinicaltrials.gov/api/v2/studies`)
- **声明**：本快照仅作登记字段对照与信息整理，**所有登记状态未核实，不代表入组资格，请以官方登记页及主治医生评估为准**。

## 检索式与原始命中统计

| source_id | 检索条件 (`query.cond`) | API totalCount | 本次拉取 | 状态 |
|---|---|---:|---:|---|
| `ctgov-sjia` | Systemic Juvenile Idiopathic Arthritis | 94 | 60 | ok |
| `ctgov-mas` | Macrophage Activation Syndrome | 30 | 30 | ok |
| `ctgov-stills` | Still Disease | 142 | 50 | ok |
| `ctgov-aosd` | Adult-Onset Still Disease | 27 | 27 | ok |
| `ctgov-sjia-ld` | Systemic Juvenile Idiopathic Arthritis Lung Disease | 11 | 11 | ok |

## 按招募状态分布

| 状态 | 条数 |
|---|---:|
| COMPLETED | 32 |
| RECRUITING | 13 |
| UNKNOWN | 8 |
| TERMINATED | 6 |
| ACTIVE_NOT_RECRUITING | 6 |
| NOT_YET_RECRUITING | 5 |
| WITHDRAWN | 2 |

## 按研究类型分布

| 类型 | 条数 |
|---|---:|
| INTERVENTIONAL | 49 |
| OBSERVATIONAL | 23 |

## 按临床分期分布

| 分期 | 条数 |
|---|---:|
| N/A | 23 |
| PHASE2 | 20 |
| PHASE3 | 19 |
| PHASE1 | 8 |
| NA | 4 |
| PHASE4 | 2 |
| EARLY_PHASE1 | 1 |

## 产物清单

- `data/trials.json`
- `research/sjia/trials.jsonl` (sha256: `935074e63f33bb7836b46af1df965db5d0747913f584f8ef8cb3e64359a29193`)
- `research/sjia/trials.sqlite` (sha256: `a5ce4e764012985a95b1c29b008e45185955cda50382d6c6212913276f6bd2ab`)
- `research/sjia/manifest.json`
- `research/trials-snapshot.json`
