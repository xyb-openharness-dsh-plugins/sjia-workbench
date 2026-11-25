import test from 'node:test'
import assert from 'node:assert/strict'
import '../public/trial-match.js'

const trialMatch = globalThis.TRIAL_MATCH

test('trial-match: sJIA interventional trial matches positively', () => {
  const res = trialMatch.score({
    title: 'A Study of Tocilizumab in Systemic Juvenile Idiopathic Arthritis',
    conditions: ['Systemic Juvenile Idiopathic Arthritis'],
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
    hasChinaSite: true,
    healthyVolunteers: false,
  }, { type: 'interventional', region: 'china', subtype: 'sjia_il1_il6' })
  assert.ok(res.pct >= 80)
  assert.notEqual(res.tier, '硬性条件不满足')
})

test('trial-match: hard exclusion for healthy volunteers and prophylactic vaccines', () => {
  const healthy = trialMatch.score({
    title: 'Phase 1 Study in Healthy Volunteers for sJIA Biomarker',
    conditions: ['Systemic Juvenile Idiopathic Arthritis'],
    rawStudyType: 'INTERVENTIONAL',
    healthyVolunteers: true,
  }, { type: 'interventional' })
  assert.equal(healthy.pct, 0)
  assert.equal(healthy.tier, '硬性条件不满足')

  const vaccine = trialMatch.score({
    title: 'Prophylactic Influenza Vaccine Immunogenicity in Healthy Children',
    conditions: ['Systemic Juvenile Idiopathic Arthritis'],
    rawStudyType: 'INTERVENTIONAL',
    healthyVolunteers: false,
  }, { type: 'interventional' })
  assert.equal(vaccine.pct, 0)
  assert.equal(vaccine.tier, '硬性条件不满足')
})
