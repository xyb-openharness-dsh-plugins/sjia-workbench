import test from 'node:test'
import assert from 'node:assert/strict'
import { extractObservationCandidates, importFiles } from '../dsh/mineru.js'

test('mineru: extract sJIA 8 core metrics from local text', () => {
  const sample = [
    '2026-11-24',
    '血清铁蛋白: 820 ng/mL',
    '血小板: 175 ×10^9/L',
    '纤维蛋白原: 3.20 g/L',
    'AST: 54 U/L',
    'CRP: 12.5 mg/L',
    '每日最高体温: 38.6 °C',
    '泼尼松等效剂量: 10 mg/d',
    'JADAS-10: 4.5 分',
  ].join('\n')
  const cands = extractObservationCandidates(sample)
  const codes = cands.map((c) => c.payload.metricCode)
  assert.deepEqual(codes, ['FERRITIN', 'PLATELET', 'FIBRINOGEN', 'AST', 'CRP', 'MAX_TEMP', 'STEROID_DOSE', 'JADAS_SCORE'])
})

test('mineru: importFiles filters unsupported extensions', () => {
  const res = importFiles([{ name: 'lab.txt', size: 100 }, { name: 'bad.exe', size: 100 }])
  assert.equal(res.accepted.length, 1)
  assert.equal(res.rejected.length, 1)
})
