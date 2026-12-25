import { test } from 'node:test'
import assert from 'node:assert/strict'
import { format, indexJson, visibleRows } from '../src/client/json.js'
import { fieldRows, headerVisibility } from '../src/client/navigation.js'

test('field navigation skips closing braces and folded descendants, with one tab stop', () => {
  const model = indexJson(format('{"a":[1,2],"b":true}'))
  const rows = visibleRows(model, new Set([1]), 600).rows
  const nav = fieldRows(model, rows, 2)
  assert.equal(nav.active, 0)
  assert.equal(nav.next(1, 1), 5)
  assert.equal(nav.next(5, -1), 1)
  assert.equal(nav.next(5, 1), 5)
  const page = visibleRows(model, new Set(), 600, 4).rows
  assert.equal(fieldRows(model, page, 0).active, 5)
})
test('typing a managed prefix never expands unrelated headers', () => {
  for (const key of ['Te', 'Host', 'Connection']) {
    const rows = [
      ['Keep-Alive', ''],
      [key, ''],
    ]
    assert.deepEqual(headerVisibility(rows, false, 1), [false, true])
    assert.deepEqual(headerVisibility(rows, false, null), [false, false])
    assert.deepEqual(headerVisibility(rows, true, null), [true, true])
    rows[1][0] += '-Custom'
    assert.deepEqual(headerVisibility(rows, false, null), [false, true])
  }
})
