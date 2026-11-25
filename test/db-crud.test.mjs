import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, createSubject, deleteSubject, addRecord, readSubject, readDerivedStatus } from '../lib/db.mjs'

test('db-crud: seed demo, create/delete subject, add sJIA records', () => {
  const db = openStore(':memory:')
  const seeded = seedDemoData(db)
  assert.equal(seeded.profiles, 2)

  const created = createSubject(db, { name: '小禾测试', ageYears: 5, meta: '托珠单抗随访' })
  assert.ok(created.profileKey.startsWith('local-'))

  const r1 = addRecord(db, {
    kind: 'lab',
    profileKey: created.profileKey,
    payload: { metricKey: 'FERRITIN', date: '2026-11-25', value: 720, unit: 'ng/mL' },
  })
  assert.equal(r1.ok, true)

  const r2 = addRecord(db, {
    kind: 'treatment',
    profileKey: created.profileKey,
    payload: { courseKind: 'tocilizumab', title: '托珠单抗 8mg/kg', startDate: '2026-11-25', regimenText: '8mg/kg q2w' },
  })
  assert.equal(r2.ok, true)

  const r3 = addRecord(db, {
    kind: 'mas_safety',
    profileKey: created.profileKey,
    payload: { loggedOn: '2026-11-25', peakTempC: 38.9, ferritinNgMl: 720, platelet10e9: 165, fibrinogenGL: 3.1, astUL: 55 },
  })
  assert.equal(r3.ok, true)

  const subj = readSubject(db, db.prepare('SELECT * FROM subjects WHERE profile_key = ?').get(created.profileKey))
  assert.equal(subj.labs.length, 1)
  assert.equal(subj.treatments.length, 1)
  assert.equal(subj.masSafetyLogs.length, 1)

  const derived = readDerivedStatus(db, created.profileKey, '2026-11-25')
  assert.equal(derived.latestFerritin, 720)

  const del = deleteSubject(db, created.profileKey)
  assert.equal(del.deleted, created.profileKey)
  closeStore(db)
})
