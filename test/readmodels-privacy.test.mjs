import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, addRecord, bootstrapForExit } from '../lib/db.mjs'

test('privacy: 3-exit isolation strips is_private=1 records', () => {
  const db = openStore(':memory:')
  seedDemoData(db)
  addRecord(db, {
    kind: 'feelings',
    profileKey: 'sjia-lele',
    payload: { topic: '私密焦虑', body: '绝对不应出现在导出或AI上下文' },
    private: true,
  })
  const full = bootstrapForExit(db, 'full')
  const leleFull = full.profiles.find((p) => p.id === 'sjia-lele')
  assert.ok(leleFull.feelings.length >= 2)

  for (const exit of ['dashboard', 'export', 'ai']) {
    const out = bootstrapForExit(db, exit)
    const lele = out.profiles.find((p) => p.id === 'sjia-lele')
    assert.equal(lele.feelings.length, 0)
    assert.ok(lele.privateCount >= 2)
  }
  closeStore(db)
})
