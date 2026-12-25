import { test } from 'node:test'
import assert from 'node:assert/strict'
import { format, indexJson } from '../src/client/json.js'
import { inspectRow, copyText } from '../src/client/inspector.js'
const model = (raw) => indexJson(format(raw))
test('duplicates, decimals and wide integers survive value and pair copy', () => {
  const m = model('{"x":9223372036854775807,"x":19.90,"ok":false,"empty":null}')
  assert.equal(copyText(m, 1), '9223372036854775807')
  assert.equal(copyText(m, 2, 'pair'), '"x": 19.90')
  assert.equal(copyText(m, 3), 'false')
  assert.equal(copyText(m, 4), 'null')
  assert.equal(copyText(m, 0), m.lines.join('\n'))
  assert.equal(inspectRow(m, 5), null)
})
test('folded objects and array elements use full source and actual sibling indices', () => {
  const m = model('{"a":[{"x":[0,1]}, {"b.c":"a\\nb"},[],{}]}')
  const i = m.lines.findIndex((s) => s.includes('b.c'))
  assert.equal(copyText(m, i, 'path'), "$.a[1]['b.c']")
  assert.equal(copyText(m, i, 'key'), 'b.c')
  assert.equal(copyText(m, i), 'a\nb')
  assert.equal(copyText(m, i - 1), '{\n  "b.c": "a\\nb"\n}')
  assert.equal(copyText(m, i - 1, 'pair'), null)
  assert.equal(copyText(m, i + 2), '[]')
  assert.equal(copyText(m, i + 3, 'path'), '$.a[3]')
  assert.equal(copyText(m, 0, 'path'), '$')
  assert.equal(copyText(m, 1, 'pair'), '"a": ' + copyText(m, 1))
})
test('escaped keys, empty strings and paths beyond 600 rows', () => {
  const m = model(JSON.stringify([...Array(620).fill(1), { "a'b\\c": { 中文: { '': '' } } }]))
  assert.equal(copyText(m, 624, 'path'), "$[620]['a\\'b\\\\c']['中文']['']")
  assert.equal(copyText(m, 624), '')
  assert.equal(copyText(m, 624, 'key'), '')
})
