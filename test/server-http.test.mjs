import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Workbench } from '../dsh/workbench.js'
import { createHandler, serveStandalone } from '../dsh/server.js'
import { fileURLToPath } from 'node:url'

const PUBLIC_DIR = fileURLToPath(new URL('../public', import.meta.url))

test('server-http: standalone health, bootstrap, trials, and static index', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sjia-srv-'))
  const wb = new Workbench({ root: dir })
  wb.open()
  const handler = createHandler({
    apiBase: '',
    publicDir: PUBLIC_DIR,
    services: {
      version: '0.1.0',
      displayVersion: 'v0.1.0',
      buildDate: '2026-11-25',
      capabilities: ['bootstrap', 'health', 'trials'],
      bootstrap: () => wb.bootstrap(),
      trialMatch: (q) => wb.trialMatch(q),
    },
  })
  const server = await serveStandalone({ port: 0, handler })
  const { port } = server.address()
  try {
    const h = await fetch(`http://127.0.0.1:${port}/api/health`).then((r) => r.json())
    assert.equal(h.ok, true)
    const b = await fetch(`http://127.0.0.1:${port}/api/bootstrap`).then((r) => r.json())
    assert.equal(b.profiles.length, 2)
    assert.equal(b.METRIC_DEFS.length, 8)
    const t = await fetch(`http://127.0.0.1:${port}/api/trials`).then((r) => r.json())
    assert.equal(t.available, true)
    assert.ok(t.total >= 70)
    const html = await fetch(`http://127.0.0.1:${port}/`).then((r) => r.text())
    assert.ok(html.includes('小幼宝 SjiaPal'))
  } finally {
    server.close()
    wb.close()
    rmSync(dir, { recursive: true, force: true })
  }
})
