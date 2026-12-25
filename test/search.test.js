import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  indexJson,
  visibleRows,
  findJson,
  findLine,
  findStep,
  findWindow,
  findRanges,
  jsonTokens,
} from '../src/client/json.js'

test('search is literal, case insensitive and counts multiple hits on one line', () => {
  const model = indexJson('{\n  "Code": "CODE [a+b] cOdE",\n  "ref": "code"\n}')
  assert.equal(findJson(model, ''), null)
  assert.equal(findJson(model, '[a+b]').total, 1)
  const query = findJson(model, 'code')
  assert.equal(query.total, 4)
  assert.deepEqual(
    [0, 1, 2, 3].map((i) => findLine(query, i)),
    [1, 1, 1, 2],
  )
  assert.deepEqual(
    findRanges(model.lines[1], query, 1, 1).map((m) => m.current),
    [false, true, false],
  )
  assert.equal(findLine(findJson(model, 'missing'), 0), -1)
  assert.equal(findStep(0, -1, 4), 3)
  assert.equal(findStep(3, 1, 4), 0)
  assert.equal(findStep(0, 1, 0), 0)
})

test('hits beyond line 600 are visible without rendering all preceding rows or losing folds', () => {
  const lines = ['{', '  "values": [', ...Array(25000).fill('    0,'), '    "needle"', '  ]', '}']
  const model = indexJson(lines.join('\n')),
    folds = new Set([1])
  const before = visibleRows(model, folds, 600)
  const i = findLine(findJson(model, 'needle'), 0)
  assert.equal(i, 25002)
  const page = visibleRows(model, new Set(), 600, findWindow(i, lines.length))
  assert.equal(page.rows.length, 600)
  assert(page.rows.some((r) => r.i === i))
  assert.deepEqual(visibleRows(model, folds, 600), before)
  assert.equal(before.rows.length, 3)
})

test('highlight ranges use exact UTF-16 offsets and keep source characters intact', () => {
  const line = '  "🌊": "🌊中文🌊"',
    model = indexJson(line)
  const spans = findRanges(line, findJson(model, '🌊'), 0, 2)
  assert.deepEqual(
    spans.map(({ start, end }) => line.slice(start, end)),
    ['🌊', '🌊', '🌊'],
  )
  const phrase = '": "🌊',
    cross = findRanges(line, findJson(model, phrase), 0, 0)[0]
  assert.equal(line.slice(cross.start, cross.end), phrase)
  assert.equal(
    jsonTokens(line)
      .map(([, v]) => v)
      .join(''),
    line,
  )
})

test('adjacent hits are counted separately but highlighted in runs', () => {
  const line = 'x'.repeat(50000),
    search = findJson(indexJson(line), 'x')
  assert.equal(search.total, 50000)
  const spans = findRanges(line, search, 0, 30000)
  assert.equal(spans.length, 3)
  assert.deepEqual(spans[1], { start: 30000, end: 30001, current: true })
})
