import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeApiBase, validateApiBase, buildApiUrl, detectForm } from '../lib/api-base.js'

test('api-base: normalize & detect standalone vs hosted', () => {
  assert.equal(normalizeApiBase(''), '')
  assert.equal(normalizeApiBase('/'), '')
  assert.equal(normalizeApiBase('/api/sjia/'), '/api/sjia')
  assert.equal(detectForm(''), 'standalone')
  assert.equal(detectForm('/api/sjia'), 'hosted')
})

test('api-base: reject trailing /api or full URL', () => {
  assert.equal(validateApiBase('/api').ok, false)
  assert.equal(validateApiBase('https://example.com/api/sjia').ok, false)
  assert.equal(validateApiBase('/api/sjia').ok, true)
  assert.equal(buildApiUrl('/api/sjia', '/api/bootstrap'), '/api/sjia/api/bootstrap')
})
