/* 小幼宝 SjiaPal · 全身型幼年特发性关节炎（sJIA · 罕见病 #74 / 国家目录 #436）交互工作台
 * 一图秀采用全期独立归一化平滑曲线、顶部独立治疗泳道与 194px 3D 翻转指标卡（JADAS_SCORE 离散圆点无连线）；
 * 私密记录（is_private=1）通过 filterPublicRecords 在看板摘要、导出、AI 上下文三出口代码级隔离。
 */
;(function (global) {
  'use strict'

  var APP_INFO = { version: '__VERSION_DISPLAY__', build: '__BUILD_DATE__' }

  var PAGES = [
    ['dashboard', '看板', ['overview', 'alerts']],
    ['metrics', '核心指标', ['cards', 'table', 'manage']],
    ['timeline', '病情一图秀', ['chart', 'tracks']],
    ['treatment', '表型与治疗', ['phenotype', 'joint_imaging', 'regimen_plan']],
    ['care', 'MAS 与肺病专护', ['mas_safety', 'sjia_ld', 'steroid_taper', 'biologic_safety']],
    ['trials', '临床研究', ['match', 'search', 'saved']],
    ['records', '资料与报告', ['docs', 'mineru', 'candidates']],
    ['visits', '复诊与私密', ['prep', 'feelings', 'hospitals']],
    ['settings', '本机设置', ['workspace', 'mineru', 'snapshot']]
  ]

  var SUB_LABELS = {
    overview: '总览与状态卡',
    alerts: 'Ravelli 2016 MAS 预警与托珠单抗假阴性提醒',
    cards: '4 组 8 项翻转卡',
    table: '完整炎症/MAS/激素明细表',
    manage: '录入与指标管理',
    chart: '多指标一图秀',
    tracks: '治疗与减停节点轨',
    phenotype: 'sJIA 起病表型与免疫遗传原话',
    joint_imaging: '关节超声/MRI 与胸部 HRCT 影像',
    regimen_plan: '生物制剂 / 激素减停 / MAS 冲击历程',
    mas_safety: 'Ravelli 2016 MAS 预警与急诊防线',
    sjia_ld: 'sJIA-LD 肺病脉氧与杵状指筛查',
    steroid_taper: '激素阶梯减停与生长/眼科保护',
    biologic_safety: '生物制剂输注安全与活疫苗禁忌',
    match: '三要素与粗筛匹配',
    search: '全库快照检索',
    saved: '已收藏试验',
    docs: '资料库与报告原文',
    mineru: 'MinerU 文档解析',
    candidates: '待核对候选队列',
    prep: '复诊问题与导出',
    feelings: '私密记录区',
    hospitals: '就诊医院与儿科风湿团队',
    workspace: '本机安全资料目录',
    snapshot: '临床试验快照状态'
  }

  /* 全量叶子路由清单（供 scripts/check-probe-coverage.mjs 校验） */
  var ROUTES = [
    'dashboard/overview',
    'dashboard/alerts',
    'metrics/cards',
    'metrics/table',
    'metrics/manage',
    'timeline/chart',
    'timeline/tracks',
    'treatment/phenotype',
    'treatment/joint_imaging',
    'treatment/regimen_plan',
    'care/mas_safety',
    'care/sjia_ld',
    'care/steroid_taper',
    'care/biologic_safety',
    'trials/match',
    'trials/search',
    'trials/saved',
    'records/docs',
    'records/mineru',
    'records/candidates',
    'visits/prep',
    'visits/feelings',
    'visits/hospitals',
    'settings/workspace',
    'settings/mineru',
    'settings/snapshot'
  ]

  var $ = function (s, root) { return (root || document).querySelector(s) }
  var $$ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)) }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    })
  }

  function fmtNum(v, dec) {
    if (v == null || !isFinite(Number(v))) return '—'
    var n = Number(v)
    return dec === 0 ? String(Math.round(n)) : n.toFixed(dec == null ? 1 : dec)
  }

  function dayDiff(fromIso, toIso) {
    if (!fromIso || !toIso) return null
    var a = Date.parse(fromIso + 'T00:00:00')
    var b = Date.parse(toIso + 'T00:00:00')
    if (!isFinite(a) || !isFinite(b)) return null
    return Math.round((b - a) / 86400000)
  }

  /* 三出口私密隔离唯一过滤函数（看板摘要 / 复诊导出 / AI 上下文共用） */
  function filterPublicRecords(rows) {
    return (rows || []).filter(function (row) {
      return !row.private && !row.is_private
    })
  }

  function countPrivateRecords(prof) {
    if (!prof) return 0
    var buckets = [
      prof.feelings, prof.labs, prof.masSafetyLogs, prof.sjiaLdLogs,
      prof.steroidTaperLogs, prof.biologicInfusionLogs, prof.visitPrep, prof.reports, prof.docs
    ]
    var n = 0
    buckets.forEach(function (list) {
      (list || []).forEach(function (item) {
        if (item && (item.private || item.is_private)) n++
      })
    })
    return n
  }

  var HOME_EXACT_RE = /^(\/Users\/[^/]+|\/home\/[^/]+|\/root|[A-Za-z]:\\Users\\[^\\]+)$/i
  var FORBIDDEN_DIR_RE = /((Desktop|桌面)$|(Downloads?|下载(夹)?)$|^(\/tmp|\/private\/tmp|\/var\/folders\/|\/private\/var\/folders\/))/i
  function isForbiddenDir(dir) {
    var clean = String(dir || '').trim()
    if (!clean) return true
    return HOME_EXACT_RE.test(clean) || FORBIDDEN_DIR_RE.test(clean)
  }

  var state = {
    profileId: '',
    page: 'dashboard',
    sub: {},
    theme: 'healing-paper',
    largeFont: false,
    range: 'all',
    zoom: 100,
    sel: ['FERRITIN', 'PLATELET', 'FIBRINOGEN', 'STEROID_DOSE'],
    showEpisodes: true,
    flipped: {},
    pinnedPoint: null,
    trialPrefs: { type: 'all', region: 'all', subtype: 'all' },
    trialQuery: '',
    trialRecords: null,
    trialSnapshotTotal: 72,
    mineruBatchId: null,
    mineruCandidates: [],
    mineruConflicts: [],
    dataRoot: '',
    mineruStatus: null
  }

  function data() { return global.DEMO_DATA || { TODAY: '2026-11-25', METRIC_GROUPS: [], METRIC_DEFS: [], profiles: [] } }
  function profiles() { return data().profiles || [] }
  function currentProfile() {
    var list = profiles()
    for (var i = 0; i < list.length; i++) if (list[i].id === state.profileId) return list[i]
    return list[0] || null
  }
  function metricDefs() { return data().METRIC_DEFS || [] }
  function metricByKey(k) {
    var list = metricDefs()
    for (var i = 0; i < list.length; i++) if (list[i].key === k) return list[i]
    return null
  }
  function currentSub(pageId) {
    var pg = PAGES.filter(function (p) { return p[0] === pageId })[0]
    var subs = pg ? pg[2] : []
    var s = state.sub[pageId]
    return subs.indexOf(s) >= 0 ? s : subs[0]
  }
  function apiBase() { return global.SJIA_API_BASE || '' }
  function liveApi() { return Boolean(global.SJIA_LIVE_API) }

  function toast(msg) {
    var el = $('#toast')
    if (!el) return
    el.textContent = msg
    el.classList.add('show')
    clearTimeout(toast._t)
    toast._t = setTimeout(function () { el.classList.remove('show') }, 2600)
  }

  function sendDraftToAi(text) {
    var input = $('#agent-input')
    if (input) {
      var prev = input.value.trim()
      input.value = prev ? prev + '\n\n' + text : text
      var pane = $('#agent-pane')
      if (pane) pane.classList.remove('collapsed')
      input.focus()
    }
    if (global.parent && global.parent !== global) {
      try { global.parent.postMessage({ type: 'sjia:draft', prompt: text }, '*') } catch (e) {}
    }
    toast('已把脱敏草稿填入 AI 输入框（只填不发）')
  }

  function labsFor(prof, key, rangeKey) {
    var rows = filterPublicRecords(prof && prof.labs).filter(function (r) {
      return r.metricKey === key && r.value != null && isFinite(Number(r.value))
    }).slice().sort(function (a, b) {
      return String(a.date || '').localeCompare(String(b.date || ''))
    })
    if (!rangeKey || rangeKey === 'all') return rows
    var days = rangeKey === '3m' ? 92 : rangeKey === '6m' ? 183 : rangeKey === '1y' ? 366 : 99999
    var today = data().TODAY || '2026-11-25'
    return rows.filter(function (r) {
      var d = dayDiff(r.date, today)
      return d == null || d <= days
    })
  }

  function metricDelta(def, rows) {
    if (!rows.length) return { last: null, prev: null, deltaText: '暂无记录', dir: 'flat' }
    var last = rows[rows.length - 1]
    var prev = rows.length >= 2 ? rows[rows.length - 2] : null
    if (!prev) return { last: last, prev: null, deltaText: '首次记录', dir: 'flat' }
    var v1 = Number(last.value), v0 = Number(prev.value)
    var diff = v1 - v0
    var dir = Math.abs(diff) < 1e-6 ? 'flat' : (diff > 0 ? 'up' : 'down')
    var txt
    if (def.changeMode === 'pct' && Math.abs(v0) > 1e-6) {
      var pct = Math.round(((v1 - v0) / Math.abs(v0)) * 100)
      txt = (pct > 0 ? '+' : '') + pct + '% 较上次'
    } else {
      txt = (diff > 0 ? '+' : '') + fmtNum(diff, def.decimals) + ' ' + def.unit
    }
    return { last: last, prev: prev, deltaText: txt, dir: dir }
  }

  function buildSparkSvg(def, rows) {
    if (!rows.length) return '<svg class="spark" viewBox="0 0 210 56" aria-hidden="true"></svg>'
    var vals = rows.map(function (r) { return Number(r.value) })
    var min = Math.min.apply(null, vals)
    var max = Math.max.apply(null, vals)
    var span = (max - min) || 1
    var w = 210, h = 56, padX = 8, padY = 8
    var pts = vals.map(function (v, i) {
      var x = vals.length === 1 ? w / 2 : padX + (i / (vals.length - 1)) * (w - padX * 2)
      var y = padY + (1 - (v - min) / span) * (h - padY * 2)
      return [x, y]
    })
    var path = ''
    if (!def.discrete && def.chartMode !== 'discrete' && pts.length > 1) {
      path = '<path d="M ' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1) }).join(' L ') + '" fill="none" stroke="' + esc(def.color) + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    }
    var dots = pts.map(function (p, i) {
      var r = i === pts.length - 1 ? 3.5 : (def.discrete ? 3.5 : 2.3)
      return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r + '" fill="' + esc(def.color) + '" stroke="#fff" stroke-width="1"/>'
    }).join('')
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + path + dots + '</svg>'
  }

  function metricCardHtml(prof, def) {
    var rows = labsFor(prof, def.key, 'all')
    var st = metricDelta(def, rows)
    var flipped = Boolean(state.flipped[def.key])
    var valStr = st.last ? fmtNum(st.last.value, def.decimals) : '—'
    var dateStr = st.last && st.last.date ? st.last.date : '未录入'
    var refStr = st.last && (st.last.refLow != null || st.last.refHigh != null)
      ? (st.last.refLow != null ? st.last.refLow : '0') + '–' + (st.last.refHigh != null ? st.last.refHigh : '∞') + ' ' + def.unit
      : '以本院检验单参考区间为准'
    return '<div class="flip-card' + (flipped ? ' is-flipped' : '') + '" data-flip-key="' + esc(def.key) + '">' +
      '<div class="flip-inner">' +
        '<div class="flip-face flip-front" data-action="flip" data-key="' + esc(def.key) + '">' +
          '<div class="fc-head">' +
            '<span class="fc-dot" style="background:' + esc(def.color) + '"></span>' +
            '<strong class="fc-title">' + esc(def.shortTitle || def.title) + '</strong>' +
            '<span class="fc-cat">' + esc(def.unit) + '</span>' +
          '</div>' +
          '<div class="fc-val-row">' +
            '<span class="fc-val">' + esc(valStr) + '</span>' +
            '<span class="fc-delta ' + esc(st.dir) + '">' + esc(st.deltaText) + '</span>' +
          '</div>' +
          buildSparkSvg(def, rows) +
          '<div class="fc-foot"><span>' + esc(dateStr) + ' · ' + rows.length + ' 次</span><span class="fc-hint">点击翻面 ↻</span></div>' +
        '</div>' +
        '<div class="flip-face flip-back" data-action="flip" data-key="' + esc(def.key) + '">' +
          '<div class="fc-back-head"><strong>' + esc(def.title) + '</strong><span>参考范围：' + esc(refStr) + '</span></div>' +
          '<p class="fc-back-note">' + esc(def.refNote || def.note || '') + '</p>' +
          '<div class="fc-back-actions">' +
            '<button type="button" class="btn-mini" data-action="add-lab-for" data-key="' + esc(def.key) + '">＋ 记一次</button>' +
            '<button type="button" class="btn-mini" data-action="jump-chart" data-key="' + esc(def.key) + '">看一图秀 →</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
  }

  function renderDashboard(prof, sub) {
    var cp = prof.clinicalProfile || {}
    var anchorDays = dayDiff(prof.anchorDate, data().TODAY || '2026-11-25')
    var privCount = countPrivateRecords(prof)
    var pubLabs = filterPublicRecords(prof.labs)
    var latestOf = function (k) {
      var list = labsFor(prof, k, 'all')
      return list.length ? list[list.length - 1] : null
    }
    var fer = latestOf('FERRITIN')
    var plt = latestOf('PLATELET')
    var fib = latestOf('FIBRINOGEN')
    var ast = latestOf('AST')
    var st = latestOf('STEROID_DOSE')

    if (sub === 'alerts') {
      var masRows = filterPublicRecords(prof.masSafetyLogs)
      var ldRows = filterPublicRecords(prof.sjiaLdLogs)
      return '<section class="card warn-card">' +
        '<div class="card-head"><div><h2>Ravelli 2016 MAS 预警与托珠单抗假阴性防线</h2><p>仅对照客观阈值原话与居家记录，绝不自动下达诊断或调整用药</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-mas">＋ 记录 MAS 安全监测</button></div>' +
        '<div class="notice-banner danger"><strong>【铁律 1 · MAS 反常下降识别】</strong> 发热 sJIA 患儿若铁蛋白 &gt;684 ng/mL 且血小板 ≤181 ×10⁹/L、AST &gt;48 U/L、甘油三酯 &gt;156 mg/dL、纤维蛋白原 ≤3.60 g/L 中满足 ≥2 项（或弛张热突变为全天持续稽留高热），切勿误以为消炎好转，须立即前往儿科风湿免疫/PICU 急诊！</div>' +
        '<div class="notice-banner" style="margin-top:10px"><strong>【铁律 2 · 托珠单抗无热/正常 CRP 屏蔽】</strong> 使用托珠单抗（抗 IL-6R）期间，发生重症肺炎、败血症或早期 MAS 时体温与 CRP 可呈假阴性（&lt;1 mg/L），必须紧盯铁蛋白、血小板、纤维蛋白原与临床精神状态。</div>' +
        '<div class="notice-banner" style="margin-top:10px"><strong>【铁律 3 · sJIA-LD 肺病与激素/活疫苗红线】</strong> &lt;2岁起病、既往 MAS 或携带 HLA-DRB1*15 患儿定期查指端急性杵状指与静息/睡眠 SpO₂（&lt;95% 立即就医）；连续激素严禁自行骤停；生物制剂期严禁接种减毒活疫苗。</div>' +
        '<div class="list-stack" style="margin-top:12px">' +
          (masRows.map(function (m) {
            return '<div class="list-item"><div><strong>' + esc(m.loggedOn) + ' · 最高体温 ' + esc(m.peakTempC != null ? m.peakTempC + ' °C' : '—') + ' · 铁蛋白 ' + esc(m.ferritinNgMl != null ? m.ferritinNgMl + ' ng/mL' : '—') + ' · PLT ' + esc(m.platelet10e9 != null ? m.platelet10e9 : '—') + '</strong><p>' + esc(m.emergencyNote || m.note || '') + '</p></div><span class="tag ' + (m.persistentFeverFlag ? 'warn' : 'ok') + '">' + (m.persistentFeverFlag ? '曾持续高热警报' : '已核对安全') + '</span></div>'
          }).join('') || '<div class="empty">暂无 MAS 安全记录</div>') +
        '</div>' +
        '<div class="list-stack" style="margin-top:12px">' +
          (ldRows.map(function (ld) {
            return '<div class="list-item"><div><strong>sJIA-LD 筛查 ' + esc(ld.loggedOn) + ' · 静息 SpO₂ ' + esc(ld.spo2RestingPct != null ? ld.spo2RestingPct + '%' : '—') + ' / 睡眠 ' + esc(ld.spo2SleepPct != null ? ld.spo2SleepPct + '%' : '—') + '</strong><p>' + esc(ld.hrctEchoNote || ld.note || '') + '</p></div><span class="tag ' + (ld.clubbingObservedFlag ? 'warn' : 'ok') + '">' + (ld.clubbingObservedFlag ? '见杵状指提示' : '无杵状指') + '</span></div>'
          }).join('')) +
        '</div>' +
      '</section>'
    }

    var dashKeys = ['FERRITIN', 'PLATELET', 'FIBRINOGEN', 'STEROID_DOSE']
    return '<section class="hero-card">' +
      '<div class="hero-top">' +
        '<div>' +
          '<div class="hero-eyebrow">' + esc(cp.subtypeLabel || prof.tag || 'sJIA 随访档案') + '</div>' +
          '<h2 class="hero-title">' + esc(prof.name) + '</h2>' +
          '<p class="hero-sub">' + esc(prof.headline || '') + '</p>' +
        '</div>' +
        '<div class="hero-stats">' +
          '<div class="stat-pill"><b>' + (anchorDays != null ? anchorDays + ' 天' : '—') + '</b><span>' + esc(prof.anchorLabel || '距随访起点') + '</span></div>' +
          '<div class="stat-pill"><b>' + pubLabs.length + ' 条</b><span>公开化验记录（私密 ' + privCount + ' 条已隔离）</span></div>' +
        '</div>' +
      '</div>' +
      (prof.actionPlan ? '<div class="action-plan-box"><strong>主治医生行动计划（原话照录）：</strong>' + esc(prof.actionPlan) + '</div>' : '') +
      '<div class="hero-actions">' +
        '<button type="button" class="btn-primary" data-action="add-lab">＋ 录入 sJIA 化验/体温</button>' +
        '<button type="button" class="pill-btn" data-action="add-mas">＋ MAS 安全监测</button>' +
        '<button type="button" class="pill-btn" data-action="add-sjia-ld">＋ sJIA-LD 脉氧筛查</button>' +
        '<button type="button" class="pill-btn" data-action="send-ai-summary">送到 AI 整理复诊摘要</button>' +
      '</div>' +
    '</section>' +
    '<section class="card">' +
      '<div class="card-head"><div><h2>关键随访指标（点击卡片可翻面看 Ravelli MAS 阈值与医学说明）</h2><p>最新铁蛋白 ' + esc(fer ? fer.value + ' ng/mL' : '—') + ' · PLT ' + esc(plt ? plt.value + ' ×10⁹/L' : '—') + ' · FIB ' + esc(fib ? fib.value + ' g/L' : '—') + ' · AST ' + esc(ast ? ast.value + ' U/L' : '—') + ' · 激素 ' + esc(st ? st.value + ' mg/d' : '—') + '</p></div><button type="button" class="btn-mini" data-nav="metrics/cards">全部 8 项指标 →</button></div>' +
      '<div class="cards-grid">' + dashKeys.map(function (k) { var d = metricByKey(k); return d ? metricCardHtml(prof, d) : '' }).join('') + '</div>' +
    '</section>' +
    '<section class="card">' +
      '<div class="card-head"><div><h2>多指标病情一图秀预览</h2><p>独立归一化纵轴 + 生物制剂与激素减停泳道（JADAS 评分为离散圆点，无连线）</p></div><button type="button" class="btn-mini" data-nav="timeline/chart">放大查看 →</button></div>' +
      renderOneChart(prof) +
    '</section>'
  }

  function renderMetrics(prof, sub) {
    if (sub === 'table') {
      var rows = filterPublicRecords(prof.labs).slice().sort(function (a, b) {
        return String(b.date || '').localeCompare(String(a.date || ''))
      })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>完整炎症、MAS 预警与激素/关节指标明细表</h2><p>按测量日期倒序，保留来源医院与检测方法</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-lab">＋ 新增化验/体温</button></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>日期</th><th>指标</th><th>测量值</th><th>参考范围</th><th>阶段</th><th>机构/方法</th><th>备注</th></tr></thead><tbody>' +
        rows.map(function (r) {
          var d = metricByKey(r.metricKey)
          return '<tr><td>' + esc(r.date || '—') + '</td><td><strong>' + esc(d ? d.title : r.metricKey) + '</strong></td><td>' + esc(fmtNum(r.value, d ? d.decimals : 1) + ' ' + (r.unit || (d ? d.unit : ''))) + '</td><td>' + esc(r.refLow != null || r.refHigh != null ? (r.refLow + '–' + r.refHigh) : '—') + '</td><td>' + esc(r.carePhase || '—') + '</td><td>' + esc((r.org || '') + (r.method ? ' · ' + r.method : '')) + '</td><td>' + esc(r.note || '—') + '</td></tr>'
        }).join('') +
        '</tbody></table></div>' +
      '</section>'
    }

    if (sub === 'manage') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>录入与指标管理</h2><p>新增 sJIA 8 项核心指标，或登记 Ravelli MAS 安全日志与 sJIA-LD 肺病筛查</p></div></div>' +
        '<div class="grid-3">' +
          '<button type="button" class="action-tile" data-action="add-lab"><strong>＋ 录入化验 / 体温 / JADAS</strong><span>铁蛋白、AST、血小板、FIB、CRP、最高体温、激素剂量、JADAS</span></button>' +
          '<button type="button" class="action-tile" data-action="add-mas"><strong>＋ 记录 MAS 安全监测</strong><span>Ravelli 2016 五项阈值核对与热型转变记录</span></button>' +
          '<button type="button" class="action-tile" data-action="add-sjia-ld"><strong>＋ 记录 sJIA-LD 脉氧筛查</strong><span>静息/睡眠 SpO₂、Schamroth 窗杵状指与 HRCT 备注</span></button>' +
        '</div>' +
      '</section>'
    }

    var groupDescs = {
      mas_ferritin_liver: '细胞因子风暴第一哨兵：Ravelli 2016 MAS 必备主门禁（铁蛋白 >684 ng/mL）与 AST >48 U/L 联合预警',
      mas_paradox_coag: '识破“假性好转悖论”：活动期常高企的血小板与纤维蛋白原一旦反常跌至 ≤181 / ≤3.60 g/L，提示 MAS 消耗',
      systemic_fever: '热型（弛张热转持续稽留热）与 CRP 追踪；注意托珠单抗期间 CRP 可呈药理性假阴性',
      steroid_joint_t2t: '激素平稳阶梯减停至零（严禁骤停）与 JADAS-10 离散圆点随访（CID ≤1.0 分）'
    }

    return (data().METRIC_GROUPS || []).map(function (g) {
      var defs = metricDefs().filter(function (m) { return m.category === g.key })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>' + esc(g.title) + '</h2><p>' + esc(groupDescs[g.key] || '') + '</p></div></div>' +
        '<div class="cards-grid">' + defs.map(function (d) { return metricCardHtml(prof, d) }).join('') + '</div>' +
      '</section>'
    }).join('')
  }

  function swimColor(kind) {
    if (kind === 'ivmp_mas') return '#dc2626'
    if (kind === 'steroid_taper') return '#059669'
    if (kind === 'tocilizumab') return '#0e7490'
    if (kind === 'canakinumab' || kind === 'anakinra') return '#c2410c'
    if (kind === 'emapalumab' || kind === 'jak_inhibitor') return '#6d5aa6'
    if (kind === 'mtx' || kind === 'cyclosporine') return '#b36b12'
    return '#4f6b82'
  }

  function smoothPath(pts) {
    if (pts.length < 2) return ''
    var d = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1)
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i], p1 = pts[i + 1]
      var mx = (p0.x + p1.x) / 2
      d += ' C ' + mx.toFixed(1) + ' ' + p0.y.toFixed(1) + ', ' + mx.toFixed(1) + ' ' + p1.y.toFixed(1) + ', ' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1)
    }
    return d
  }

  function renderOneChart(prof) {
    var defs = metricDefs()
    var picked = state.sel.filter(function (k) { return metricByKey(k) })
    var series = picked.map(function (k) {
      var def = metricByKey(k)
      var rows = labsFor(prof, k, state.range)
      return { def: def, rows: rows }
    })

    var allDates = []
    series.forEach(function (s) {
      s.rows.forEach(function (r) { if (r.date && allDates.indexOf(r.date) < 0) allDates.push(r.date) })
    })
    ;(prof.treatments || []).forEach(function (t) {
      if (t.startDate && allDates.indexOf(t.startDate) < 0) allDates.push(t.startDate)
      if (t.endDate && allDates.indexOf(t.endDate) < 0) allDates.push(t.endDate)
    })
    allDates.sort()
    if (!allDates.length) allDates = [data().TODAY || '2026-11-25']

    var tMin = Date.parse(allDates[0] + 'T00:00:00')
    var tMax = Date.parse(allDates[allDates.length - 1] + 'T00:00:00')
    var tSpan = Math.max(86400000, tMax - tMin)
    var W = 820, H = 310
    var padL = 46, padR = 64, padT = 64, padB = 34
    var plotW = W - padL - padR
    var plotH = H - padT - padB

    function xOf(iso) {
      var t = Date.parse(iso + 'T00:00:00')
      if (!isFinite(t)) return padL
      return padL + ((t - tMin) / tSpan) * plotW
    }

    var swimHtml = ''
    if (state.showEpisodes) {
      var trs = prof.treatments || []
      swimHtml = '<g class="swimlanes">' + trs.map(function (t, idx) {
        var x1 = xOf(t.startDate)
        var x2 = t.endDate ? xOf(t.endDate) : (padL + plotW)
        var y = 14 + (idx % 2) * 20
        var color = swimColor(t.courseKind)
        if (Math.abs(x2 - x1) < 6) {
          return '<polygon points="' + x1.toFixed(1) + ',' + (y - 5) + ' ' + (x1 + 5).toFixed(1) + ',' + y + ' ' + x1.toFixed(1) + ',' + (y + 5) + ' ' + (x1 - 5).toFixed(1) + ',' + y + '" fill="' + color + '"/>' +
            '<line x1="' + x1.toFixed(1) + '" y1="' + padT + '" x2="' + x1.toFixed(1) + '" y2="' + (H - padB) + '" stroke="' + color + '" stroke-dasharray="3,3" opacity="0.35"/>' +
            '<text x="' + (x1 + 8).toFixed(1) + '" y="' + (y + 4) + '" font-size="11" fill="' + color + '">' + esc(t.title) + '</text>'
        }
        return '<rect x="' + x1.toFixed(1) + '" y="' + (y - 6) + '" width="' + Math.max(8, x2 - x1).toFixed(1) + '" height="12" rx="6" fill="' + color + '" opacity="0.22" stroke="' + color + '"/>' +
          '<text x="' + (x1 + 6).toFixed(1) + '" y="' + (y + 4) + '" font-size="10.5" fill="' + color + '">' + esc(t.title) + '</text>'
      }).join('') + '</g>'
    }

    var gridHtml = [0, 0.25, 0.5, 0.75, 1].map(function (frac) {
      var y = padT + (1 - frac) * plotH
      return '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#f0dcd5" stroke-dasharray="2,3"/>'
    }).join('')

    var endLabels = []
    var curvesHtml = series.map(function (s) {
      var def = s.def
      var rows = s.rows
      if (!rows.length) return ''
      var vals = rows.map(function (r) { return Number(r.value) })
      var minV = Math.min.apply(null, vals)
      var maxV = Math.max.apply(null, vals)
      var span = (maxV - minV) || 1
      var pts = rows.map(function (r) {
        var norm = (Number(r.value) - minV) / span
        return {
          x: xOf(r.date),
          y: padT + (1 - norm) * plotH,
          row: r
        }
      })
      var isDiscrete = Boolean(def.discrete || def.chartMode === 'discrete')
      var pathEl = ''
      if (pts.length >= 2 && !isDiscrete) {
        pathEl = '<path class="curve-path" data-metric="' + esc(def.key) + '" d="' + smoothPath(pts) + '" fill="none" stroke="' + esc(def.color) + '" stroke-width="2.6" pathLength="1"/>'
      }
      var dotsEl = pts.map(function (pt, idx) {
        return '<circle class="chart-dot' + (isDiscrete ? ' discrete-dot' : '') + '" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="' + (isDiscrete ? '5.2' : '4.5') + '" fill="' + esc(def.color) + '" stroke="#fff" stroke-width="1.5" data-pin-metric="' + esc(def.key) + '" data-pin-idx="' + idx + '"><title>' + esc(def.shortTitle + ' ' + pt.row.date + ': ' + pt.row.value + ' ' + def.unit) + '</title></circle>'
      }).join('')
      var lastPt = pts[pts.length - 1]
      if (lastPt) {
        endLabels.push({ x: lastPt.x + 8, y: lastPt.y + 3.5, color: def.color, text: fmtNum(lastPt.row.value, def.decimals) })
      }
      return '<g data-series="' + esc(def.key) + '">' + pathEl + dotsEl + '</g>'
    }).join('')

    endLabels.sort(function (a, b) { return a.y - b.y })
    for (var ei = 1; ei < endLabels.length; ei++) {
      if (endLabels[ei].y - endLabels[ei - 1].y < 13) endLabels[ei].y = endLabels[ei - 1].y + 13
    }
    var maxLblY = H - padB - 2
    for (var ej = endLabels.length - 1; ej >= 0; ej--) {
      if (endLabels[ej].y > maxLblY) endLabels[ej].y = maxLblY
      if (ej > 0 && endLabels[ej].y - endLabels[ej - 1].y < 13) endLabels[ej - 1].y = endLabels[ej].y - 13
    }
    var endLabelsHtml = '<g class="end-labels">' + endLabels.map(function (lb) {
      return '<text x="' + lb.x.toFixed(1) + '" y="' + lb.y.toFixed(1) + '" font-size="11" font-weight="600" fill="' + esc(lb.color) + '">' + esc(lb.text) + '</text>'
    }).join('') + '</g>'

    var tickFracs = [0, 0.25, 0.5, 0.75, 1]
    var axisHtml = tickFracs.map(function (f, i) {
      var idx = Math.min(allDates.length - 1, Math.round(f * (allDates.length - 1)))
      var x = padL + f * plotW
      var anchor = i === 0 ? 'start' : (i === tickFracs.length - 1 ? 'end' : 'middle')
      return '<text x="' + x.toFixed(1) + '" y="' + (H - 10) + '" text-anchor="' + anchor + '" font-size="11" fill="#785b53">' + esc(allDates[idx].slice(2, 7)) + '</text>'
    }).join('')

    var chipsHtml = defs.map(function (d) {
      var active = state.sel.indexOf(d.key) >= 0
      return '<button type="button" class="chip' + (active ? ' is-on' : '') + '" data-action="toggle-series" data-key="' + esc(d.key) + '">' +
        '<span class="chip-dot" style="background:' + esc(d.color) + '"></span>' + esc(d.shortTitle) + (d.discrete ? ' (离散)' : '') +
      '</button>'
    }).join('')

    var legendHtml = series.map(function (s) {
      var d = s.def
      var latest = s.rows.length ? s.rows[s.rows.length - 1] : null
      var isDisc = Boolean(d.discrete || d.chartMode === 'discrete')
      return '<span class="legend-item">' +
        '<span class="legend-swatch" style="background:' + esc(d.color) + (isDisc ? ';border-radius:50%;width:8px;height:8px' : '') + '"></span>' +
        '<b>' + esc(d.shortTitle) + '</b>' +
        '<em>' + (latest ? esc(fmtNum(latest.value, d.decimals) + ' ' + d.unit) : '无数据') + (isDisc ? ' · 离散散点' : '') + '</em>' +
      '</span>'
    }).join('')

    var zoomPct = Math.max(100, Number(state.zoom) || 100)
    return '<div class="chart-box">' +
      '<div class="chart-toolbar">' +
        '<div class="seg-group">' +
          [['3m', '近3月'], ['6m', '近6月'], ['1y', '近1年'], ['all', '全病程']].map(function (r) {
            return '<button type="button" class="seg' + (state.range === r[0] ? ' is-on' : '') + '" data-action="set-range" data-range="' + r[0] + '">' + r[1] + '</button>'
          }).join('') +
        '</div>' +
        '<div class="seg-group">' +
          '<button type="button" class="seg' + (state.showEpisodes ? ' is-on' : '') + '" data-action="toggle-episodes">治疗泳道</button>' +
          '<button type="button" class="seg" data-action="zoom-out">－</button>' +
          '<span class="zoom-lbl">' + zoomPct + '%</span>' +
          '<button type="button" class="seg" data-action="zoom-in">＋</button>' +
        '</div>' +
      '</div>' +
      '<div class="chip-row">' + chipsHtml + '</div>' +
      '<div class="chart-scroll"><svg class="one-chart" style="width:' + zoomPct + '%" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="多指标归一化病情趋势一图秀">' +
        gridHtml + swimHtml + curvesHtml + endLabelsHtml + axisHtml +
      '</svg></div>' +
      '<div class="chart-legend">' + legendHtml + '</div>' +
    '</div>'
  }

  function renderTimeline(prof, sub) {
    if (sub === 'tracks') {
      var events = []
      ;(prof.treatments || []).forEach(function (t) {
        events.push({ date: t.startDate, kind: '治疗/生物制剂', title: t.title, detail: t.regimenText || t.note || '' })
      })
      ;(prof.jointImaging || []).forEach(function (im) {
        events.push({ date: im.assessedOn, kind: im.modalityLabel, title: im.targetSite, detail: im.findingSummary || im.imagingNoteVerbatim || '' })
      })
      filterPublicRecords(prof.masSafetyLogs).forEach(function (m) {
        events.push({ date: m.loggedOn, kind: 'MAS 监测', title: '铁蛋白 ' + (m.ferritinNgMl ?? '—') + ' / PLT ' + (m.platelet10e9 ?? '—'), detail: m.emergencyNote || '' })
      })
      events.sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')) })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>sJIA 随访节点与治疗轨</h2><p>按时间倒序合并展示生物制剂/激素减停、关节/HRCT 影像与 MAS 监测节点</p></div></div>' +
        '<div class="timeline-list">' +
          (events.map(function (ev) {
            return '<div class="tl-item"><div class="tl-date">' + esc(ev.date || '—') + '</div><div class="tl-body"><span class="tl-kind">' + esc(ev.kind) + '</span><strong>' + esc(ev.title) + '</strong><p>' + esc(ev.detail) + '</p></div></div>'
          }).join('') || '<div class="empty">暂无节点记录</div>') +
        '</div>' +
      '</section>'
    }
    return '<section class="card">' +
      '<div class="card-head"><div><h2>多指标独立归一化病情一图秀</h2><p>各指标按自身观测范围独立归一化后叠加对比；JADAS_SCORE 严格渲染为离散圆点无连线</p></div></div>' +
      renderOneChart(prof) +
    '</section>'
  }

  function renderTreatment(prof, sub) {
    if (sub === 'phenotype') {
      var cp = prof.clinicalProfile || {}
      return '<section class="card">' +
        '<div class="card-head"><div><h2>sJIA 起病表型、生物制剂史与肺病/骨穿原话</h2><p>仅照录主治医生病历与检查报告原话，不做自动临床分型判定</p></div></div>' +
        '<div class="kv-grid">' +
          '<div class="kv"><span>首次起病年龄</span><strong>' + esc(cp.onsetAgeText || '未登记') + '</strong></div>' +
          '<div class="kv"><span>临床病程分型（原话）</span><strong>' + esc(cp.clinicalPhenotypeText || '待登记') + '</strong></div>' +
          '<div class="kv"><span>起病全身与关节特征</span><strong>' + esc(cp.systemicFeaturesText || '待登记') + '</strong></div>' +
          '<div class="kv"><span>IL-1 / IL-6 生物制剂史</span><strong>' + esc(cp.biologicHistoryText || '未使用或待登记') + '</strong></div>' +
          '<div class="kv"><span>既往 MAS 发作史</span><strong>' + esc(cp.priorMasHistoryText || '无既往 MAS 发作') + '</strong></div>' +
          '<div class="kv"><span>sJIA-LD 肺病筛查状态</span><strong>' + esc(cp.sjiaLdStatusText || '未见异常') + '</strong></div>' +
          '<div class="kv"><span>骨穿鉴别与免疫遗传原话</span><strong>' + esc(cp.geneticsMarrowNote || '待登记') + '</strong></div>' +
          '<div class="kv"><span>感染筛查与活疫苗禁忌</span><strong>' + esc(cp.vaccineInfectionNote || '待登记') + '</strong></div>' +
        '</div>' +
      '</section>'
    }

    if (sub === 'joint_imaging') {
      var imgs = prof.jointImaging || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>关节超声/MRI 与胸部 HRCT 影像随访</h2><p>覆盖双腕/双髋/颈椎/颞下颌关节（TMJ）及胸部 HRCT/肺动脉压心超原话摘录</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-imaging">＋ 登记影像随访</button></div>' +
        '<div class="list-stack">' +
          (imgs.map(function (im) {
            return '<div class="list-item"><div><strong>' + esc(im.assessedOn) + ' · ' + esc(im.modalityLabel) + '（' + esc(im.targetSite) + '）</strong><p>' + esc(im.findingSummary || '') + '</p><p class="muted">' + esc(im.imagingNoteVerbatim || '') + '</p></div><span class="tag">' + esc(im.scanOrg || '影像科') + '</span></div>'
          }).join('') || '<div class="empty">暂无影像随访记录</div>') +
        '</div>' +
      '</section>'
    }

    var trs = prof.treatments || []
    var addBtn = '<button type="button" class="btn-primary" data-action="add-treatment">＋ 记录新治疗事件</button>'
    return '<section class="card">' +
      '<div class="card-head"><div><h2>生物制剂、激素阶梯减停与 MAS 抢救历程</h2><p>按时间记录托珠单抗/阿那白滞素/卡那单抗/依马利尤单抗、泼尼松减停与甲氨蝶呤 qw</p></div>' + addBtn + '</div>' +
      '<div class="list-stack">' +
        (trs.map(function (t) {
          return '<div class="list-item"><div><strong>' + esc(t.title) + '</strong><p>' + esc(t.regimenText || '') + '</p><p class="muted">' + esc(t.startDate + (t.endDate ? ' → ' + t.endDate : ' 至今')) + (t.cumulativeNote ? ' · ' + esc(t.cumulativeNote) : '') + '</p></div><span class="tag">' + esc(t.statusText || '进行中') + '</span></div>'
        }).join('') || '<div class="empty">暂无治疗事件记录</div>') +
      '</div>' +
      '<div class="card-foot-action" style="margin-top:14px">' + addBtn + '</div>' +
    '</section>'
  }

  function renderCare(prof, sub) {
    if (sub === 'sjia_ld') {
      var ldRows = filterPublicRecords(prof.sjiaLdLogs)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>sJIA 相关肺病（sJIA-LD）筛查专护</h2><p>针对 &lt;2岁起病、既往 MAS、HLA-DRB1*15 或生物制剂超敏反应患儿：居家观察急性杵状指与静息/睡眠 SpO₂</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-sjia-ld">＋ 记录脉氧与杵状指筛查</button></div>' +
        '<div class="notice-banner"><strong>居家两分钟早筛法：</strong> 对合双手指尖观察甲床 Schamroth 菱形窗是否消失（急性指趾杵状变）；使用儿童指夹血氧仪测清醒静息及夜间睡眠 SpO₂（若 &lt;95% 或较平时下降 ≥3% 立即就医查胸部 HRCT 与心脏超声）。</div>' +
        '<div class="list-stack" style="margin-top:12px">' +
          (ldRows.map(function (ld) {
            return '<div class="list-item"><div><strong>' + esc(ld.loggedOn) + ' · 静息 SpO₂ ' + esc(ld.spo2RestingPct != null ? ld.spo2RestingPct + '%' : '—') + ' · 睡眠 SpO₂ ' + esc(ld.spo2SleepPct != null ? ld.spo2SleepPct + '%' : '—') + '</strong><p>' + esc(ld.hrctEchoNote || ld.note || '') + '</p></div><span class="tag ' + (ld.clubbingObservedFlag || ld.eosinophilDressFlag ? 'warn' : 'ok') + '">' + (ld.clubbingObservedFlag ? '见杵状指' : '无杵状指') + '</span></div>'
          }).join('') || '<div class="empty">暂无 sJIA-LD 筛查记录</div>') +
        '</div>' +
      '</section>'
    }

    if (sub === 'steroid_taper') {
      var stRows = filterPublicRecords(prof.steroidTaperLogs)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>糖皮质激素阶梯减停与生长/骨/眼科保护</h2><p>统一折算为泼尼松等效 mg/d（5mg 泼尼松 = 4mg 甲泼尼龙）；连续用药 &gt;2 周严禁自行骤停</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-steroid">＋ 记录激素减量与身高</button></div>' +
        '<div class="list-stack">' +
          (stRows.map(function (st) {
            return '<div class="list-item"><div><strong>' + esc(st.assessedOn) + ' · 泼尼松等效 ' + esc(st.prednisoneEqMgD != null ? st.prednisoneEqMgD + ' mg/d' : '—') + ' · 身高 ' + esc(st.heightCm != null ? st.heightCm + ' cm' : '—') + '</strong><p>' + esc(st.boneEyeNote || st.note || '') + '</p></div><span class="tag ok">' + (st.taperGuardConfirmed ? '已核对禁骤停' : '待核对') + '</span></div>'
          }).join('') || '<div class="empty">暂无激素减停记录</div>') +
        '</div>' +
      '</section>'
    }

    if (sub === 'biologic_safety') {
      var bioRows = filterPublicRecords(prof.biologicInfusionLogs)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>生物制剂输注/注射安全与活疫苗禁忌</h2><p>使用 IL-1/IL-6 生物制剂、环孢素、JAKi 或中高剂量激素期间严禁接种麻腮风、水痘、卡介苗等减毒活疫苗</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-biologic">＋ 记录输注/注射安全</button></div>' +
        '<div class="list-stack">' +
          (bioRows.map(function (bi) {
            return '<div class="list-item"><div><strong>' + esc(bi.loggedOn) + ' · ' + esc(bi.biologicAgent) + '</strong><p>' + esc(bi.doseScheduleNote || '') + ' · ' + esc(bi.safetyLabNote || '') + '</p></div><span class="tag ' + (bi.infusionReactionFlag ? 'warn' : 'ok') + '">' + (bi.infusionReactionFlag ? '曾有输注反应' : '耐受平稳') + '</span></div>'
          }).join('') || '<div class="empty">暂无生物制剂输注记录</div>') +
        '</div>' +
      '</section>'
    }

    var masRows = filterPublicRecords(prof.masSafetyLogs)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>Ravelli 2016 MAS 预警与急诊安全日志</h2><p>必备主条件：铁蛋白 &gt;684 ng/mL；次要 4 项满足 ≥2 项：PLT ≤181 ×10⁹/L、AST &gt;48 U/L、TG &gt;156 mg/dL、FIB ≤3.60 g/L</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-mas">＋ 记录 MAS 安全监测</button></div>' +
      '<div class="list-stack">' +
        (masRows.map(function (m) {
          return '<div class="list-item"><div><strong>' + esc(m.loggedOn) + ' · 体温 ' + esc(m.peakTempC != null ? m.peakTempC + '°C' : '—') + ' · 铁蛋白 ' + esc(m.ferritinNgMl != null ? m.ferritinNgMl : '—') + ' · PLT ' + esc(m.platelet10e9 != null ? m.platelet10e9 : '—') + ' · FIB ' + esc(m.fibrinogenGL != null ? m.fibrinogenGL : '—') + ' · AST ' + esc(m.astUL != null ? m.astUL : '—') + '</strong><p>' + esc(m.emergencyNote || m.note || '') + '</p></div><span class="tag ' + (m.persistentFeverFlag ? 'warn' : 'ok') + '">' + (m.tociMaskConfirmed ? '已核对CRP假阴性' : '待核对') + '</span></div>'
        }).join('') || '<div class="empty">暂无 MAS 安全监测记录</div>') +
      '</div>' +
    '</section>'
  }

  function trialCards(prof, records, mode) {
    var TM = global.TRIAL_MATCH
    var saved = prof.savedTrials || []
    var list = (records || []).slice()
    if (mode === 'saved') list = list.filter(function (r) { return saved.indexOf(r.nctId) >= 0 })
    if (mode === 'search' && state.trialQuery) {
      var q = state.trialQuery.toLowerCase()
      list = list.filter(function (r) { return JSON.stringify(r).toLowerCase().indexOf(q) >= 0 })
    }
    if (!list.length) return '<div class="empty">当前筛选条件下暂无临床试验记录</div>'

    return '<div class="trial-list">' + list.slice(0, 30).map(function (r) {
      var res = TM ? TM.score(r, state.trialPrefs) : { pct: null, tier: '需补充信息', items: [] }
      var scoreCls = res.tier === '硬性条件不满足' ? 'bad' : (res.pct >= 75 ? 'good' : (res.pct != null ? 'mid' : 'unk'))
      var scoreText = res.pct == null ? '待补' : (res.pct + '%')
      var isSaved = saved.indexOf(r.nctId) >= 0
      var condText = Array.isArray(r.conditions) ? r.conditions.slice(0, 3).join(' / ') : String(r.conditions || '')
      var intervText = Array.isArray(r.interventions) && r.interventions.length ? r.interventions.slice(0, 4).join('、') : '观察性随访 / 见官网方案'
      var phaseText = Array.isArray(r.phases) && r.phases.length ? r.phases.join(' / ') : '分期未填'
      return '<article class="trial-card">' +
        '<div class="tc-head">' +
          '<div class="tc-score ' + scoreCls + '">' +
            '<small>登记字段符合度</small>' +
            '<b>' + esc(scoreText) + '</b>' +
            '<small>' + esc(res.tier) + '</small>' +
            '<small>' + esc(res.matched + ' / ' + res.checked + ' 项对得上') + '</small>' +
            '<small>待确认 ' + esc(res.unknown) + ' 项</small>' +
            '<small>不是入组资格 · 未核实</small>' +
          '</div>' +
          '<div class="tc-main">' +
            '<div class="tc-meta"><span class="nct-badge">' + esc(r.nctId) + '</span><span>' + esc(r.studyType || r.rawStudyType || '') + '</span><span>' + esc(phaseText) + '</span><span>' + esc(r.statusNote || r.overallStatus) + '</span>' + (r.hasChinaSite ? '<span class="tag ok">含中国/港澳台中心</span>' : '') + '</div>' +
            '<h3 class="tc-title">' + esc(r.title) + '</h3>' +
            '<div class="tc-three">' +
              '<div><b>研究目的与适应症：</b>' + esc(condText || 'sJIA / MAS / Still 病') + '</div>' +
              '<div><b>给药方式与干预：</b>' + esc(intervText) + '</div>' +
              '<div><b>关键入排提示：</b>' + esc(r.healthyVolunteers ? '含健康志愿者（sJIA 患者不适用）' : '登记状态未核实，具体年龄与生物制剂洗脱期以官方登记页为准') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="tc-actions">' +
            '<button type="button" class="btn-mini" data-action="toggle-save-trial" data-nct="' + esc(r.nctId) + '">' + (isSaved ? '★ 已收藏' : '☆ 收藏') + '</button>' +
            (r.sourceUrl ? '<a class="btn-mini" href="' + esc(r.sourceUrl) + '" target="_blank" rel="noopener noreferrer">官网 ↗</a>' : '') +
          '</div>' +
        '</div>' +
      '</article>'
    }).join('') + '</div>'
  }

  function renderTrials(prof, sub) {
    var records = state.trialRecords || data().TRIAL_SAMPLES || []
    var total = state.trialSnapshotTotal || records.length
    var toolbar = '<div class="trial-filters">' +
      '<select id="tf-type" data-action="trial-pref" data-pref="type"><option value="all">全部研究类型</option><option value="interventional"' + (state.trialPrefs.type === 'interventional' ? ' selected' : '') + '>干预性试验</option><option value="observational"' + (state.trialPrefs.type === 'observational' ? ' selected' : '') + '>观察性研究</option></select>' +
      '<select id="tf-region" data-action="trial-pref" data-pref="region"><option value="all">全部地区</option><option value="china"' + (state.trialPrefs.region === 'china' ? ' selected' : '') + '>优先含中国/港澳台中心</option></select>' +
      '<select id="tf-subtype" data-action="trial-pref" data-pref="subtype"><option value="all">全部 sJIA 临床情景</option><option value="sjia_mas"' + (state.trialPrefs.subtype === 'sjia_mas' ? ' selected' : '') + '>MAS / IFN-γ / IL-18</option><option value="sjia_il1_il6"' + (state.trialPrefs.subtype === 'sjia_il1_il6' ? ' selected' : '') + '>IL-1 / IL-6 / JAKi</option><option value="sjia_ld"' + (state.trialPrefs.subtype === 'sjia_ld' ? ' selected' : '') + '>sJIA-LD 肺病</option></select>' +
      (sub === 'search' ? '<input type="search" id="trial-q" value="' + esc(state.trialQuery) + '" placeholder="搜 NCT 号、药物名（Tocilizumab / Canakinumab / Emapalumab）…">' : '') +
    '</div>'
    return '<section class="card">' +
      '<div class="card-head"><div><h2>ClinicalTrials.gov sJIA / MAS 真实研究快照（共 ' + total + ' 条）</h2><p>已硬性剔除健康志愿者与预防性疫苗研究；登记状态一律标「未核实」，以官方页与主诊医生为准</p></div></div>' +
      toolbar + trialCards(prof, records, sub) +
    '</section>'
  }

  function renderRecords(prof, sub) {
    if (sub === 'mineru') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>MinerU 化验单与出院小结解析</h2><p>支持本地粘贴文本抽取 sJIA 8 项指标（铁蛋白/AST/PLT/FIB/CRP/体温/激素/JADAS），或配置 Token 后云解析 PDF</p></div></div>' +
        '<div class="form-stack">' +
          '<label>粘贴检验单/出院小结文本（例如：2026-11-24 血清铁蛋白: 215 ng/mL，血小板: 280，纤维蛋白原: 3.10 g/L，AST: 28 U/L）</label>' +
          '<textarea id="mineru-local-text" rows="5" placeholder="2026-11-24&#10;血清铁蛋白: 215 ng/mL&#10;血小板: 280 ×10^9/L&#10;纤维蛋白原: 3.10 g/L&#10;AST: 28 U/L&#10;CRP: 2.4 mg/L"></textarea>' +
          '<div class="row-actions"><button type="button" class="btn-primary" data-action="run-mineru-local">本机抽取候选指标</button></div>' +
        '</div>' +
      '</section>'
    }
    if (sub === 'candidates') {
      var cands = state.mineruCandidates || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>待核对候选队列（in_use = 0）</h2><p>解析抽取结果先进入待核对队列，人工确认后再正式写入化验记录</p></div>' +
        (cands.length ? '<button type="button" class="btn-primary" data-action="verify-mineru">确认入库所选</button>' : '') + '</div>' +
        (cands.length ? '<div class="list-stack">' + cands.map(function (c) {
          return '<div class="list-item"><div><strong>' + esc(c.metricCode) + ' = ' + esc(c.valueNum) + ' ' + esc(c.unitRaw || '') + '</strong><p>日期：' + esc(c.occurredAt || '未填') + ' · 来源：' + esc(c.sourceText || '') + '</p></div><span class="tag">待核对</span></div>'
        }).join('') + '</div>' : '<div class="empty">当前没有待核对候选，请先在「MinerU 文档解析」粘贴文本抽取。</div>') +
      '</section>'
    }
    var docs = filterPublicRecords(prof.docs)
    var reps = filterPublicRecords(prof.reports)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>资料库与报告原件</h2><p>骨穿鉴别报告、铁蛋白/凝血复查单、HRCT 与出院小结原件索引</p></div><button type="button" class="btn-primary" data-action="add-report">＋ 登记医疗报告</button></div>' +
      '<div class="list-stack">' +
        reps.map(function (r) {
          return '<div class="list-item"><div><strong>' + esc(r.title) + '</strong><p>' + esc(r.keyFinding || '') + '</p><p class="muted">' + esc((r.reportedOn || '') + ' · ' + (r.kind || '')) + '</p></div><span class="tag ok">' + esc(r.sourceState || '已登记') + '</span></div>'
        }).join('') +
        docs.map(function (d) {
          return '<div class="list-item"><div><strong>' + esc(d.name) + '</strong><p class="muted">' + esc((d.docDate || '') + ' · ' + (d.docType || '')) + '</p></div><span class="tag">' + esc(d.state || '已登记') + '</span></div>'
        }).join('') +
      '</div>' +
    '</section>'
  }

  function renderVisits(prof, sub) {
    if (sub === 'feelings') {
      var feels = prof.feelings || []
      return '<section class="card priv-card">' +
        '<div class="card-head"><div><h2>私密感受记录区（三出口隔离：is_private = 1）</h2><p>此区内容绝不进入看板摘要、复诊导出或 AI 对话上下文</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-feeling">＋ 写一条私密感受</button></div>' +
        '<div class="list-stack">' +
          (feels.map(function (f) {
            return '<div class="list-item priv"><div><strong>' + esc(f.notedOn) + ' · ' + esc(f.topic || '照护记录') + '</strong><p>' + esc(f.body) + '</p><p class="muted">记录人：' + esc(f.author || '家长') + '</p></div><span class="tag">私密隔离</span></div>'
          }).join('') || '<div class="empty">暂无私密记录</div>') +
        '</div>' +
      '</section>'
    }
    if (sub === 'hospitals') {
      var hosps = prof.hospitals || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>就诊医院与儿科风湿免疫团队</h2><p>记录主诊医院、急诊 PICU 绿色通道及随访联系方式</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-hospital">＋ 添加就诊医院</button></div>' +
        '<div class="list-stack">' +
          (hosps.map(function (h) {
            return '<div class="list-item"><div><strong>' + esc(h.name) + '</strong><p>' + esc((h.dept || '') + (h.contact ? ' · ' + h.contact : '')) + '</p></div><span class="tag">v' + esc(h.ver || 1) + '</span></div>'
          }).join('') || '<div class="empty">暂无就诊医院记录</div>') +
        '</div>' +
      '</section>'
    }
    var prep = filterPublicRecords(prof.visitPrep)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>复诊问题清单与脱敏导出</h2><p>自动排除全部私密记录，仅整理客观化验、用药与待问医生的问题</p></div>' +
      '<div class="row-actions"><button type="button" class="btn-primary" data-action="add-visit-q">＋ 新增复诊问题</button><button type="button" class="pill-btn" data-action="send-ai-summary">送到 AI 整理</button></div></div>' +
      '<div class="list-stack">' +
        (prep.map(function (v) {
          return '<div class="list-item"><div><strong>' + esc(v.content) + '</strong><p class="muted">' + esc((v.addedOn || '') + ' · ' + (v.sourceRef || '')) + '</p></div><span class="tag">' + (v.answered ? '已解答' : '待问医生') + '</span></div>'
        }).join('') || '<div class="empty">暂无复诊问题</div>') +
      '</div>' +
    '</section>'
  }

  function renderSettings(prof, sub) {
    if (sub === 'mineru') {
      var ms = state.mineruStatus || {}
      return '<section class="card">' +
        '<div class="card-head"><div><h2>MinerU 云解析 Token 配置</h2><p>密钥保存在本机 0600 文件中，绝不进数据库或日志</p></div></div>' +
        '<div class="form-stack">' +
          '<p>当前状态：<strong>' + (ms.configured ? '已配置（' + esc(ms.masked || '****') + '）' : '未配置') + '</strong> · ' + esc(ms.note || '') + '</p>' +
          '<input type="password" id="mineru-token-input" placeholder="粘贴 MinerU API Token…">' +
          '<div class="row-actions"><button type="button" class="btn-primary" data-action="save-mineru-token">保存到本机密钥文件</button></div>' +
        '</div>' +
      '</section>'
    }
    if (sub === 'snapshot') {
      var meta = data().TRIAL_SNAPSHOT_META || {}
      return '<section class="card">' +
        '<div class="card-head"><div><h2>ClinicalTrials.gov 离线临床试验快照</h2><p>本机离线 SQLite 只读快照，含 sJIA / MAS / Still 病 / sJIA-LD 真实研究</p></div></div>' +
        '<div class="kv-grid">' +
          '<div class="kv"><span>快照日期</span><strong>' + esc(meta.snapshotDate || '2026-11-25') + '</strong></div>' +
          '<div class="kv"><span>有效研究总数</span><strong>' + esc(state.trialSnapshotTotal || meta.total || 72) + ' 条</strong></div>' +
          '<div class="kv"><span>健康受试者/预防性疫苗</span><strong>0 条（已 100% 硬性剔除）</strong></div>' +
          '<div class="kv"><span>数据来源</span><strong>' + esc(meta.source || 'ClinicalTrials.gov API v2') + '</strong></div>' +
        '</div>' +
      '</section>'
    }
    return '<section class="card">' +
      '<div class="card-head"><div><h2>本机安全资料目录</h2><p>严禁使用用户主目录、桌面、下载根目录或临时目录 /tmp</p></div></div>' +
      '<div class="form-stack">' +
        '<p>当前目录：<code>' + esc(state.dataRoot || '演示态（未连接后端）') + '</code></p>' +
        '<input type="text" id="data-root-input" value="' + esc(state.dataRoot || '') + '" placeholder="/Users/你的用户名/sjia-records">' +
        '<div class="row-actions"><button type="button" class="btn-primary" data-action="save-data-root">检查并切换目录</button></div>' +
      '</div>' +
    '</section>'
  }

  function renderNav() {
    var nav = $('#nav')
    if (!nav) return
    nav.innerHTML = PAGES.map(function (p) {
      var active = state.page === p[0]
      return '<button type="button" class="nav-item' + (active ? ' is-on' : '') + '" data-nav="' + p[0] + '">' + esc(p[1]) + '</button>'
    }).join('')
  }

  function renderSubtabs() {
    var box = $('#subtabs')
    if (!box) return
    var pg = PAGES.filter(function (p) { return p[0] === state.page })[0]
    var subs = pg ? pg[2] : []
    var cur = currentSub(state.page)
    box.innerHTML = subs.map(function (s) {
      return '<button type="button" class="subtab' + (cur === s ? ' is-on' : '') + '" role="tab" aria-selected="' + (cur === s ? 'true' : 'false') + '" data-sub="' + s + '">' + esc(SUB_LABELS[s] || s) + '</button>'
    }).join('')
  }

  function render() {
    var prof = currentProfile()
    var sel = $('#profile-select')
    if (sel) {
      sel.innerHTML = profiles().map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (prof && p.id === prof.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'
      }).join('')
    }
    var pmeta = $('#profile-meta')
    if (pmeta && prof) pmeta.textContent = prof.tag || ''

    renderNav()
    renderSubtabs()

    var pg = PAGES.filter(function (p) { return p[0] === state.page })[0]
    var sub = currentSub(state.page)
    var pt = $('#page-title')
    var ps = $('#page-sub')
    if (pt) pt.textContent = pg ? pg[1] : '看板'
    if (ps) ps.textContent = SUB_LABELS[sub] || ''

    var main = $('#main')
    if (!main || !prof) return
    var html = ''
    if (state.page === 'dashboard') html = renderDashboard(prof, sub)
    else if (state.page === 'metrics') html = renderMetrics(prof, sub)
    else if (state.page === 'timeline') html = renderTimeline(prof, sub)
    else if (state.page === 'treatment') html = renderTreatment(prof, sub)
    else if (state.page === 'care') html = renderCare(prof, sub)
    else if (state.page === 'trials') html = renderTrials(prof, sub)
    else if (state.page === 'records') html = renderRecords(prof, sub)
    else if (state.page === 'visits') html = renderVisits(prof, sub)
    else if (state.page === 'settings') html = renderSettings(prof, sub)
    main.innerHTML = html
  }

  function openDialog(title, bodyHtml, onSubmit) {
    var dlg = $('#dialog')
    if (!dlg) return
    $('#dialog-title').textContent = title
    $('#dialog-body').innerHTML = bodyHtml
    openDialog._onSubmit = onSubmit
    if (typeof dlg.showModal === 'function') dlg.showModal()
    else dlg.setAttribute('open', 'open')
  }

  function closeDialog() {
    var dlg = $('#dialog')
    if (!dlg) return
    if (typeof dlg.close === 'function' && dlg.open) dlg.close()
    else dlg.removeAttribute('open')
  }

  function persistRecord(kind, payload, isPrivate) {
    var prof = currentProfile()
    if (!prof) return Promise.resolve()
    if (!liveApi()) {
      if (kind === 'lab') prof.labs.push({ id: 'loc-' + Date.now(), metricKey: payload.metricKey, date: payload.date, value: Number(payload.value), unit: payload.unit || '', carePhase: payload.carePhase || '随访期', org: payload.org || '家长自录', note: payload.note || '' })
      else if (kind === 'treatment') prof.treatments.push({ id: 'tr-' + Date.now(), courseKind: payload.courseKind, title: payload.title, regimenText: payload.regimenText, startDate: payload.startDate, endDate: payload.endDate || null, cumulativeNote: payload.cumulativeNote, statusText: payload.statusText || '进行中' })
      else if (kind === 'mas_safety') prof.masSafetyLogs.push({ id: 'mas-' + Date.now(), loggedOn: payload.loggedOn, peakTempC: payload.peakTempC, ferritinNgMl: payload.ferritinNgMl, platelet10e9: payload.platelet10e9, fibrinogenGL: payload.fibrinogenGL, astUL: payload.astUL, persistentFeverFlag: payload.persistentFeverFlag ? 1 : 0, tociMaskConfirmed: 1, emergencyNote: payload.emergencyNote })
      else if (kind === 'sjia_ld') prof.sjiaLdLogs.push({ id: 'ld-' + Date.now(), loggedOn: payload.loggedOn, spo2RestingPct: payload.spo2RestingPct, spo2SleepPct: payload.spo2SleepPct, clubbingObservedFlag: payload.clubbingObservedFlag ? 1 : 0, hrctEchoNote: payload.hrctEchoNote })
      else if (kind === 'steroid_taper') prof.steroidTaperLogs.push({ id: 'st-' + Date.now(), assessedOn: payload.assessedOn, prednisoneEqMgD: payload.prednisoneEqMgD, heightCm: payload.heightCm, taperGuardConfirmed: 1, boneEyeNote: payload.boneEyeNote })
      else if (kind === 'biologic_infusion') prof.biologicInfusionLogs.push({ id: 'bio-' + Date.now(), loggedOn: payload.loggedOn, biologicAgent: payload.biologicAgent, doseScheduleNote: payload.doseScheduleNote, liveVaccineGuard: 1, safetyLabNote: payload.safetyLabNote })
      else if (kind === 'joint_imaging') prof.jointImaging.push({ id: 'img-' + Date.now(), assessedOn: payload.assessedOn, modalityLabel: payload.modalityLabel, targetSite: payload.targetSite, findingSummary: payload.findingSummary, scanOrg: payload.scanOrg })
      else if (kind === 'visit_prep') prof.visitPrep.push({ id: 'vp-' + Date.now(), itemKind: 'question', content: payload.content, sourceRef: payload.sourceRef || '家长提问', addedOn: data().TODAY, answered: false })
      else if (kind === 'feelings') prof.feelings.push({ id: 'feel-' + Date.now(), kind: 'feel', notedOn: data().TODAY, topic: payload.topic, body: payload.body, author: payload.author || '家长', private: true })
      else if (kind === 'report') prof.reports.push({ id: 'rep-' + Date.now(), title: payload.title, kind: payload.kind, reportedOn: payload.reportedOn, sourceState: '原件已登记', keyFinding: payload.keyFinding })
      render()
      toast('已保存（演示模式）')
      return Promise.resolve()
    }
    return fetch(apiBase() + '/api/records', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kind: kind, profileKey: prof.id, payload: payload, private: Boolean(isPrivate) })
    }).then(function (r) { return r.json() }).then(function (res) {
      if (!res.ok) throw new Error(res.error || '保存失败')
      return fetch(apiBase() + '/api/bootstrap').then(function (r) { return r.json() }).then(function (b) {
        if (b && Array.isArray(b.profiles)) {
          data().profiles = b.profiles
          render()
          toast('已保存到本机 SQLite')
        }
      })
    }).catch(function (e) { toast('保存失败：' + e.message) })
  }

  function handleAction(act, el) {
    var prof = currentProfile()
    var today = data().TODAY || '2026-11-25'
    if (act === 'flip') {
      var k = el.getAttribute('data-key')
      state.flipped[k] = !state.flipped[k]
      render()
    } else if (act === 'jump-chart') {
      var jk = el.getAttribute('data-key')
      if (state.sel.indexOf(jk) < 0) state.sel.push(jk)
      state.page = 'timeline'
      state.sub.timeline = 'chart'
      render()
    } else if (act === 'toggle-series') {
      var sk = el.getAttribute('data-key')
      var idx = state.sel.indexOf(sk)
      if (idx >= 0 && state.sel.length > 1) state.sel.splice(idx, 1)
      else if (idx < 0) state.sel.push(sk)
      render()
    } else if (act === 'set-range') {
      state.range = el.getAttribute('data-range') || 'all'
      render()
    } else if (act === 'toggle-episodes') {
      state.showEpisodes = !state.showEpisodes
      render()
    } else if (act === 'zoom-in') {
      state.zoom = Math.min(200, (state.zoom || 100) + 25)
      render()
    } else if (act === 'zoom-out') {
      state.zoom = Math.max(100, (state.zoom || 100) - 25)
      render()
    } else if (act === 'add-lab' || act === 'add-lab-for') {
      var preset = el.getAttribute('data-key') || 'FERRITIN'
      openDialog('录入 sJIA 化验 / 体温 / JADAS 指标',
        '<label>指标<select name="metricKey">' + metricDefs().map(function (d) { return '<option value="' + esc(d.key) + '"' + (d.key === preset ? ' selected' : '') + '>' + esc(d.title) + ' (' + esc(d.unit) + ')</option>' }).join('') + '</select></label>' +
        '<label>日期<input type="date" name="date" value="' + esc(today) + '" required></label>' +
        '<label>数值<input type="number" step="0.01" name="value" required placeholder="例如 185"></label>' +
        '<label>机构/备注<input type="text" name="note" placeholder="本院检验科 / 家长自录"></label>',
        function (fd) {
          var d = metricByKey(fd.get('metricKey'))
          persistRecord('lab', { metricKey: fd.get('metricKey'), date: fd.get('date'), value: Number(fd.get('value')), unit: d ? d.unit : '', note: fd.get('note') })
        })
    } else if (act === 'add-treatment') {
      openDialog('记录 sJIA 生物制剂 / 激素减停 / MAS 抢救事件',
        '<div class="notice-banner" style="margin-bottom:10px"><strong>安全核对提示：</strong> 1) 连续使用糖皮质激素严禁自行骤停；2) 托珠单抗期间可屏蔽发热与 CRP；3) 生物制剂期严禁接种减毒活疫苗。</div>' +
        '<label>治疗类别<select name="courseKind"><option value="tocilizumab">托珠单抗（Tocilizumab · IL-6R）</option><option value="canakinumab">卡那单抗（Canakinumab · IL-1β）</option><option value="anakinra">阿那白滞素（Anakinra · IL-1Ra）</option><option value="steroid_taper">全身糖皮质激素阶梯减停</option><option value="ivmp_mas">急性 MAS 甲泼尼龙冲击抢救</option><option value="emapalumab">依马利尤单抗（Emapalumab · IFN-γ）</option><option value="mtx">甲氨蝶呤（MTX 每周1次）</option><option value="cyclosporine">环孢素 A（CsA）</option><option value="jak_inhibitor">JAK 抑制剂</option></select></label>' +
        '<label>简短标题（用于一图秀泳道）<input type="text" name="title" required placeholder="例如 卡那单抗 4mg/kg q4w"></label>' +
        '<label>完整医嘱方案原话<input type="text" name="regimenText" placeholder="例如 80mg 每 4 周皮下注射"></label>' +
        '<label>开始日期<input type="date" name="startDate" value="' + esc(today) + '" required></label>' +
        '<label>结束日期（进行中请留空）<input type="date" name="endDate"></label>' +
        '<label>安全核对与备注<input type="text" name="cumulativeNote" value="已核对：禁骤停激素 / 托珠单抗屏蔽CRP / 禁打减毒活疫苗"></label>',
        function (fd) {
          persistRecord('treatment', {
            courseKind: fd.get('courseKind'),
            title: fd.get('title'),
            regimenText: fd.get('regimenText'),
            startDate: fd.get('startDate'),
            endDate: fd.get('endDate') || null,
            cumulativeNote: fd.get('cumulativeNote'),
            statusText: fd.get('endDate') ? '已完成' : '进行中'
          })
        })
    } else if (act === 'add-mas') {
      openDialog('记录 Ravelli 2016 MAS 安全监测',
        '<label>监测日期<input type="date" name="loggedOn" value="' + esc(today) + '" required></label>' +
        '<label>最高体温 (°C)<input type="number" step="0.1" name="peakTempC" value="36.8"></label>' +
        '<label>血清铁蛋白 (ng/mL · 警戒 &gt;684)<input type="number" step="1" name="ferritinNgMl"></label>' +
        '<label>血小板 (×10⁹/L · 警戒 ≤181)<input type="number" step="1" name="platelet10e9"></label>' +
        '<label>纤维蛋白原 (g/L · 警戒 ≤3.60)<input type="number" step="0.01" name="fibrinogenGL"></label>' +
        '<label>AST (U/L · 警戒 &gt;48)<input type="number" step="1" name="astUL"></label>' +
        '<label>急诊/主治医生处置原话<input type="text" name="emergencyNote" placeholder="记录热型变化或复诊核对情况"></label>',
        function (fd) {
          persistRecord('mas_safety', {
            loggedOn: fd.get('loggedOn'),
            peakTempC: fd.get('peakTempC') ? Number(fd.get('peakTempC')) : null,
            ferritinNgMl: fd.get('ferritinNgMl') ? Number(fd.get('ferritinNgMl')) : null,
            platelet10e9: fd.get('platelet10e9') ? Number(fd.get('platelet10e9')) : null,
            fibrinogenGL: fd.get('fibrinogenGL') ? Number(fd.get('fibrinogenGL')) : null,
            astUL: fd.get('astUL') ? Number(fd.get('astUL')) : null,
            emergencyNote: fd.get('emergencyNote')
          })
        })
    } else if (act === 'add-sjia-ld') {
      openDialog('记录 sJIA-LD 肺病脉氧与杵状指筛查',
        '<label>筛查日期<input type="date" name="loggedOn" value="' + esc(today) + '" required></label>' +
        '<label>清醒静息 SpO₂ (%)<input type="number" step="0.5" name="spo2RestingPct" value="98"></label>' +
        '<label>夜间睡眠 SpO₂ (%)<input type="number" step="0.5" name="spo2SleepPct" value="97"></label>' +
        '<label>是否观察到急性杵状指<select name="clubbingObservedFlag"><option value="0">否（Schamroth 菱形窗存在）</option><option value="1">是（需尽快就医）</option></select></label>' +
        '<label>HRCT / 心超备注<input type="text" name="hrctEchoNote" placeholder="例如 居家脉氧平稳，无呼吸急促"></label>',
        function (fd) {
          persistRecord('sjia_ld', {
            loggedOn: fd.get('loggedOn'),
            spo2RestingPct: Number(fd.get('spo2RestingPct')),
            spo2SleepPct: Number(fd.get('spo2SleepPct')),
            clubbingObservedFlag: Number(fd.get('clubbingObservedFlag')),
            hrctEchoNote: fd.get('hrctEchoNote')
          })
        })
    } else if (act === 'add-steroid') {
      openDialog('记录糖皮质激素减量与身高',
        '<label>评估日期<input type="date" name="assessedOn" value="' + esc(today) + '" required></label>' +
        '<label>泼尼松等效日剂量 (mg/d)<input type="number" step="0.5" name="prednisoneEqMgD" required></label>' +
        '<label>身高 (cm)<input type="number" step="0.1" name="heightCm"></label>' +
        '<label>骨保护/眼科随访备注<input type="text" name="boneEyeNote" placeholder="钙+维D，眼科裂隙灯正常"></label>',
        function (fd) {
          persistRecord('steroid_taper', {
            assessedOn: fd.get('assessedOn'),
            prednisoneEqMgD: Number(fd.get('prednisoneEqMgD')),
            heightCm: fd.get('heightCm') ? Number(fd.get('heightCm')) : null,
            boneEyeNote: fd.get('boneEyeNote')
          })
        })
    } else if (act === 'add-biologic') {
      openDialog('记录生物制剂输注/注射安全',
        '<label>日期<input type="date" name="loggedOn" value="' + esc(today) + '" required></label>' +
        '<label>药物名称<input type="text" name="biologicAgent" required placeholder="托珠单抗 / 卡那单抗 / 阿那白滞素"></label>' +
        '<label>剂量与间隔<input type="text" name="doseScheduleNote" placeholder="例如 8mg/kg q2w"></label>' +
        '<label>安全检验与活疫苗禁忌核对<input type="text" name="safetyLabNote" value="已核对生物制剂期禁打减毒活疫苗"></label>',
        function (fd) {
          persistRecord('biologic_infusion', {
            loggedOn: fd.get('loggedOn'),
            biologicAgent: fd.get('biologicAgent'),
            doseScheduleNote: fd.get('doseScheduleNote'),
            safetyLabNote: fd.get('safetyLabNote')
          })
        })
    } else if (act === 'add-imaging') {
      openDialog('登记关节或胸部影像随访',
        '<label>检查日期<input type="date" name="assessedOn" value="' + esc(today) + '" required></label>' +
        '<label>检查方式<input type="text" name="modalityLabel" required placeholder="关节肌骨超声 / TMJ MRI / 胸部HRCT"></label>' +
        '<label>检查部位<input type="text" name="targetSite" required placeholder="双腕双膝 / 颞下颌关节 / 双肺"></label>' +
        '<label>报告原话摘录<input type="text" name="findingSummary"></label>',
        function (fd) {
          persistRecord('joint_imaging', { assessedOn: fd.get('assessedOn'), modalityLabel: fd.get('modalityLabel'), targetSite: fd.get('targetSite'), findingSummary: fd.get('findingSummary') })
        })
    } else if (act === 'add-visit-q') {
      openDialog('新增复诊问题',
        '<label>问题内容<textarea name="content" rows="3" required placeholder="例如：当前铁蛋白与血小板平稳，是否可继续激素减量？"></textarea></label>' +
        '<label>来源/分类<input type="text" name="sourceRef" value="家长复诊清单"></label>',
        function (fd) { persistRecord('visit_prep', { content: fd.get('content'), sourceRef: fd.get('sourceRef') }) })
    } else if (act === 'add-feeling') {
      openDialog('写一条私密感受（不进 AI 与导出）',
        '<label>主题<input type="text" name="topic" placeholder="例如：夜间测体温焦虑"></label>' +
        '<label>内容<textarea name="body" rows="4" required></textarea></label>',
        function (fd) { persistRecord('feelings', { topic: fd.get('topic'), body: fd.get('body') }, true) })
    } else if (act === 'add-report') {
      openDialog('登记医疗报告原件',
        '<label>报告标题<input type="text" name="title" required></label>' +
        '<label>报告日期<input type="date" name="reportedOn" value="' + esc(today) + '"></label>' +
        '<label>原话摘录<textarea name="keyFinding" rows="3"></textarea></label>',
        function (fd) { persistRecord('report', { title: fd.get('title'), reportedOn: fd.get('reportedOn'), keyFinding: fd.get('keyFinding') }) })
    } else if (act === 'add-hospital') {
      openDialog('添加就诊医院',
        '<label>医院名称<input type="text" name="name" required></label>' +
        '<label>科室<input type="text" name="dept" value="儿科风湿免疫科"></label>' +
        '<label>联系方式<input type="text" name="contact"></label>',
        function (fd) {
          if (!liveApi()) { prof.hospitals.push({ id: 'h-' + Date.now(), name: fd.get('name'), dept: fd.get('dept'), contact: fd.get('contact'), ver: 1 }); render(); toast('已添加（演示模式）'); return }
          fetch(apiBase() + '/api/hospitals', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ profileKey: prof.id, name: fd.get('name'), dept: fd.get('dept'), contact: fd.get('contact') }) }).then(function () { toast('已保存医院') })
        })
    } else if (act === 'create-subject') {
      openDialog('新建患儿档案',
        '<label>患儿姓名或昵称<input type="text" name="name" required placeholder="例如：小禾"></label>' +
        '<label>年龄（岁）<input type="number" name="ageYears" min="0" max="30"></label>' +
        '<label>起病与治疗备注<input type="text" name="meta" placeholder="例如：3岁起病 · 托珠单抗随访"></label>',
        function (fd) {
          var name = fd.get('name')
          if (!liveApi()) {
            var id = 'local-' + Date.now().toString(36)
            profiles().push({ id: id, name: name, ageYears: fd.get('ageYears') ? Number(fd.get('ageYears')) : null, tag: fd.get('meta') || '个人 sJIA 档案', headline: '个人 sJIA 与 MAS 专护随访档案', clinicalProfile: {}, treatments: [], labs: [], masSafetyLogs: [], sjiaLdLogs: [], steroidTaperLogs: [], biologicInfusionLogs: [], jointImaging: [], meds: [], visitPrep: [], feelings: [], reports: [], docs: [], hospitals: [], savedTrials: [] })
            state.profileId = id
            render()
            toast('已新建档案（演示模式）')
            return
          }
          fetch(apiBase() + '/api/subjects', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: name, ageYears: fd.get('ageYears') ? Number(fd.get('ageYears')) : null, meta: fd.get('meta') }) })
            .then(function (r) { return r.json() })
            .then(function (res) {
              return fetch(apiBase() + '/api/bootstrap').then(function (r) { return r.json() }).then(function (b) {
                if (b && Array.isArray(b.profiles)) {
                  data().profiles = b.profiles
                  if (res.profileKey) state.profileId = res.profileKey
                  render()
                  toast('已新建档案')
                }
              })
            })
        })
    } else if (act === 'toggle-save-trial') {
      var nct = el.getAttribute('data-nct')
      var saved = prof.savedTrials || (prof.savedTrials = [])
      var si = saved.indexOf(nct)
      if (si >= 0) saved.splice(si, 1)
      else saved.push(nct)
      render()
      toast(si >= 0 ? '已取消收藏 ' + nct : '已收藏 ' + nct)
    } else if (act === 'send-ai-summary') {
      var pubLabs = filterPublicRecords(prof.labs)
      var qs = filterPublicRecords(prof.visitPrep).map(function (v) { return '- ' + v.content }).join('\n')
      var draft = '【脱敏复诊整理草稿（不含私密记录）】\n档案：' + prof.name + '\n摘要：' + (prof.headline || '') + '\n公开化验数：' + pubLabs.length + ' 条\n待问医生问题：\n' + (qs || '- 暂无')
      sendDraftToAi(draft)
    } else if (act === 'run-mineru-local') {
      var text = ($('#mineru-local-text') && $('#mineru-local-text').value) || ''
      if (!text.trim()) { toast('请先粘贴文本'); return }
      if (!liveApi()) {
        toast('本机抽取需连接后端服务；已提取示例候选')
        state.mineruCandidates = [{ metricCode: 'FERRITIN', valueNum: 215, unitRaw: 'ng/mL', occurredAt: today, sourceText: '演示抽取' }]
        state.sub.records = 'candidates'
        render()
        return
      }
      fetch(apiBase() + '/api/mineru/import', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ profileKey: prof.id, files: [{ name: 'paste.txt', size: text.length }] }) })
        .then(function (r) { return r.json() })
        .then(function (b) {
          state.mineruBatchId = b.batchRowId
          return fetch(apiBase() + '/api/mineru/extract-local', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ batchRowId: b.batchRowId, name: 'paste.txt', text: text, dateHint: today }) })
        })
        .then(function (r) { return r.json() })
        .then(function (res) {
          state.mineruCandidates = res.candidates || []
          state.sub.records = 'candidates'
          render()
          toast(res.note || '抽取完成')
        })
    } else if (act === 'verify-mineru') {
      var ids = (state.mineruCandidates || []).map(function (c) { return c.candidateId }).filter(Boolean)
      if (!liveApi() || !ids.length) { state.mineruCandidates = []; render(); toast('已确认入库'); return }
      fetch(apiBase() + '/api/mineru/verify', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ profileKey: prof.id, acceptIds: ids }) })
        .then(function (r) { return r.json() })
        .then(function (res) {
          state.mineruCandidates = []
          return fetch(apiBase() + '/api/bootstrap').then(function (r) { return r.json() }).then(function (b) {
            if (b && Array.isArray(b.profiles)) data().profiles = b.profiles
            render()
            toast(res.note || '已入库')
          })
        })
    } else if (act === 'save-data-root') {
      var dir = ($('#data-root-input') && $('#data-root-input').value) || ''
      if (isForbiddenDir(dir)) { toast('禁止使用主目录、桌面、下载根目录或 /tmp'); return }
      if (!liveApi()) { state.dataRoot = dir; render(); toast('目录格式校验通过'); return }
      fetch(apiBase() + '/api/root', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ dir: dir }) })
        .then(function (r) { return r.json() })
        .then(function (res) {
          if (res.error) throw new Error(res.error)
          state.dataRoot = res.dir
          render()
          toast('已切换资料目录')
        }).catch(function (e) { toast(e.message) })
    } else if (act === 'save-mineru-token') {
      var tk = ($('#mineru-token-input') && $('#mineru-token-input').value) || ''
      if (!liveApi()) { toast('演示模式不保存密钥'); return }
      fetch(apiBase() + '/api/mineru/token', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: tk }) })
        .then(function (r) { return r.json() })
        .then(function (res) {
          if (!res.ok) throw new Error(res.error || '保存失败')
          toast('Token 已保存到本机 0600 文件')
        }).catch(function (e) { toast(e.message) })
    }
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      var navEl = e.target.closest('[data-nav]')
      if (navEl) {
        var target = navEl.getAttribute('data-nav')
        var parts = target.split('/')
        state.page = parts[0]
        if (parts[1]) state.sub[parts[0]] = parts[1]
        var sb = $('#sidebar')
        if (sb) sb.classList.remove('open')
        render()
        return
      }
      var subEl = e.target.closest('[data-sub]')
      if (subEl) {
        state.sub[state.page] = subEl.getAttribute('data-sub')
        render()
        return
      }
      var actEl = e.target.closest('[data-action]')
      if (actEl) {
        handleAction(actEl.getAttribute('data-action'), actEl)
        return
      }
      if (e.target.id === 'btn-menu') {
        var sb2 = $('#sidebar')
        if (sb2) sb2.classList.toggle('open')
      } else if (e.target.id === 'btn-theme') {
        var themes = ['healing-paper', 'clinical-sage', 'dawn-clarity', 'dark']
        var next = themes[(themes.indexOf(state.theme) + 1) % themes.length]
        state.theme = next
        document.documentElement.setAttribute('data-theme', next)
      } else if (e.target.id === 'btn-font') {
        state.largeFont = !state.largeFont
        document.documentElement.setAttribute('data-font', state.largeFont ? 'large' : 'normal')
      } else if (e.target.id === 'agent-toggle' || e.target.id === 'btn-agent-close') {
        var pane = $('#agent-pane')
        if (pane) pane.classList.toggle('collapsed')
      } else if (e.target.id === 'dialog-close' || e.target.id === 'dialog-cancel') {
        closeDialog()
      }
    })

    document.addEventListener('change', function (e) {
      if (e.target.id === 'profile-select') {
        state.profileId = e.target.value
        render()
      } else if (e.target.getAttribute('data-action') === 'trial-pref') {
        state.trialPrefs[e.target.getAttribute('data-pref')] = e.target.value
        render()
      }
    })

    document.addEventListener('input', function (e) {
      if (e.target.id === 'trial-q') {
        state.trialQuery = e.target.value
        render()
      }
    })

    var form = $('#dialog-form')
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault()
        if (openDialog._onSubmit) openDialog._onSubmit(new FormData(form))
        closeDialog()
      })
    }
  }

  function init() {
    var list = profiles()
    if (list.length && !state.profileId) state.profileId = list[0].id
    bindEvents()
    render()
  }

  global.SJIA_APP = {
    APP_INFO: APP_INFO,
    ROUTES: ROUTES,
    state: state,
    render: render,
    filterPublicRecords: filterPublicRecords,
    countPrivateRecords: countPrivateRecords
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
  else init()
})(typeof window !== 'undefined' ? window : globalThis)


/* ── 开发版/宿主态数据源（scripts/migrate-public.mjs 注入点；原型无此块）── */
;(function () {
  var apiBase = "__API_BASE__"
  if (location.protocol === 'file:') return
  if (window.parent !== window) {
    var dieIds = ['agent-pane', 'agent-splitter', 'agent-toggle']
    for (var i = 0; i < dieIds.length; i++) {
      var dead = document.getElementById(dieIds[i])
      if (dead && dead.parentNode) dead.parentNode.removeChild(dead)
    }
  }
  window.SJIA_API_BASE = apiBase
  fetch(apiBase + '/api/bootstrap').then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status)
    return r.json()
  }).then(function (b) {
    if (!b || !Array.isArray(b.profiles) || !b.profiles.length || b.TODAY == null) throw new Error('bootstrap 形状不符')
    window.SJIA_LIVE_API = true
    window.DEMO_DATA.TODAY = b.TODAY
    window.DEMO_DATA.profiles = b.profiles
    if (Array.isArray(b.METRIC_DEFS) && b.METRIC_DEFS.length) window.DEMO_DATA.METRIC_DEFS = b.METRIC_DEFS
    var app = window.SJIA_APP
    if (app && app.render) {
      app.state.profileId = b.profiles[0].id
      app.render()
    }
  }).catch(function (e) {
    console.warn('[sjiapal] bootstrap 不可用，继续使用演示数据：', String((e && e.message) || e))
  })
  fetch(apiBase + '/api/trials').then(function (r) {
    return r.ok ? r.json() : null
  }).then(function (t) {
    if (t && Array.isArray(t.records) && t.records.length && window.SJIA_APP) {
      window.SJIA_APP.state.trialRecords = t.records
      if (t.total) window.SJIA_APP.state.trialSnapshotTotal = t.total
      if (window.SJIA_APP.state.page === 'trials') window.SJIA_APP.render()
    }
  }).catch(function () {})
})()
