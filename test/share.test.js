import { test } from 'node:test'
import assert from 'node:assert/strict'
import { addQuote, nodeContent, snapshotQuote, responseSource } from '../src/client/share.js'
import { format, indexJson, jsonTokens } from '../src/client/json.js'

test('preview metadata and syntax highlighting preserve the exact selected JSON', () => {
  const model = indexJson(format('{"items":[{"id":9223372036854775807,"amount":19.90,"amount":20.00}]}'))
  const preview = snapshotQuote(nodeContent(model, 2))
  assert.equal(preview.path, '$.items[0]')
  assert.equal(preview.json, true)
  assert.equal(preview.summary.label, 'Curvo · JSON ·')
  assert.equal(preview.summary.body, '$.items[0]')
  assert.equal(preview.summary.detail, 'Object · 3 fields')
  assert(!JSON.stringify(preview.summary).includes('9223372036854775807'))
  const shown = jsonTokens(preview.body)
    .map(([, text]) => text)
    .join('')
  assert.equal(shown, preview.body)
  assert.equal(preview.quote, 'Curvo · JSON · $.items[0]\n\n```json\n' + shown + '\n```')
  const raw = snapshotQuote({ text: 'plain response' })
  assert.equal(raw.json, false)
  assert.equal(raw.path, '')
})

test('request body highlighting preserves spacing, line breaks and exact numbers', () => {
  const text = '{\n  "id" : 9223372036854775807, "price":19.90, "中文":true, "data":null\n}\n'
  const tokens = jsonTokens(text)
  assert.equal(tokens.map(([, part]) => part).join(''), text)
  assert.deepEqual(
    tokens.filter(([type]) => type).map(([type]) => type),
    ['key', 'num', 'key', 'num', 'key', 'bool', 'key', 'null'],
  )
})

test('whole response quote summaries distinguish arrays and objects without leaking values', () => {
  for (const [text, shape] of [
    ['[1,2]', 'Array[2]'],
    ['{"name":"demo"}', 'Object'],
  ]) {
    const q = snapshotQuote({ text, json: true })
    assert.equal(q.summary.body, shape)
    assert.equal(q.quote, `Curvo · JSON · ${shape}\n\n\`\`\`json\n${text}\n\`\`\``)
  }
})

test('quote title matches the card without domain, query or credentials', () => {
  const data = nodeContent(indexJson(format('[{"email":"example"}]')), 2)
  const source = responseSource('GET', 'https://example.test/api/v1/comments?token=hidden#section')
  const q = snapshotQuote(data, source)
  assert.equal(q.summary.label, 'Curvo · GET comments ·')
  assert.equal(q.summary.body, '$[0].email')
  assert.equal(q.summary.detail, 'String')
  assert.equal(q.quote.split('\n')[0], 'Curvo · GET comments · $[0].email')
  assert.equal(
    q.quote.split('\n').slice(1).join('\n'),
    snapshotQuote(data).quote.split('\n').slice(1).join('\n'),
  )
  assert.equal(responseSource('POST', 'https://example.test/orders', '创建订单').name, '创建订单')
  for (const path of ['/', '/token/abc', '/users/123456789', '/users/name%40example.test'])
    assert.equal(responseSource('GET', 'https://example.test' + path), null)
})
test('private parent keys are omitted from both the card and actual quote', () => {
  for (const key of [
    'demo@example.test',
    '13800000000',
    'x'.repeat(64),
    'access_token',
    '+1 (555) 010-1234',
  ]) {
    const model = indexJson(format(JSON.stringify({ [key]: { count: 2 } })))
    const q = snapshotQuote(nodeContent(model, 2))
    assert(!JSON.stringify(q).includes(key))
    assert(q.pathHidden)
    assert(q.sensitive)
    assert.equal(q.body, '{"count": 2}')
  }
})
test('chat and agent share one title without byte counts', () => {
  const source = responseSource('GET', 'https://example.test/posts?userId=1', '查询用户 1 的文章列表')
  for (const q of [
    snapshotQuote({ text: 'hello' }),
    snapshotQuote({ text: 'hello' }, source),
    snapshotQuote({ text: '[]', json: true }, source),
    snapshotQuote({ text: '{}', json: true, path: '$[0]' }, source),
  ]) {
    assert.equal(q.quote.split('\n')[0], `${q.summary.label} ${q.summary.body}`)
    assert.doesNotMatch(JSON.stringify(q.summary), /\d+ (B|KB|MB)|Text · Text/)
  }
})
test('summary counts only top-level entries and omits root path', () => {
  const s = snapshotQuote({ text: '[{},[1,2],"a,b"]', path: '$', json: true })
  assert.equal(s.summary.body, 'Array[3]')
  assert.equal(snapshotQuote({ text: '[]', json: true }).caption, 'Array[0]')
})
test('selected JSON shares exact literals and paths without siblings', () => {
  const model = indexJson(
    format(
      '{"skip":"hidden","data":[{"id":9223372036854775807,"id":19.90,"name":"a\\nb"},"hello",null]}',
    ),
  )
  const object = nodeContent(model, 3)
  assert.equal(object.path, '$.data[0]')
  assert(!object.text.includes('skip'))
  assert.match(object.text, /9223372036854775807/)
  assert.match(object.text, /19\.90/)
  assert.equal(nodeContent(model, 5).text, '{"id": 19.90}')
  assert.equal(nodeContent(model, 6).text, '{"name": "a\\nb"}')
  assert.equal(nodeContent(model, 8).text, '"hello"')
  assert.equal(nodeContent(model, 9).text, 'null')
  assert.equal(nodeContent(model, 0).text, model.lines.join('\n'))
})
test('quote preview bounds UTF-8 size and keeps raw text separate from Markdown', () => {
  const q = snapshotQuote({ text: 'token\r\n```\nhello' })
  assert(q.sensitive)
  assert(q.quote.includes('````text\n' + q.body + '\n````'))
  assert(Object.isFrozen(q))
  assert(Object.isFrozen(q.summary))
  assert(snapshotQuote({ text: 'a'.repeat(16384) }).large)
  assert.equal(snapshotQuote({ text: '汉'.repeat(23000) }).error, 'shareLarge')
  assert.equal(snapshotQuote({ text: ' ' }).error, 'shareEmpty')
})
test('quote insertion is scoped to the captured editable session, never submits or replaces', () => {
  const calls = []
  let phase = 'plain',
    removed = false
  const target = {
    key: 'A',
    props: {
      sessionId: 'A',
      inputActions: {
        insertQuote(...args) {
          calls.push(args)
          return true
        },
        submit() {
          throw Error('unexpected send')
        },
        setDraft() {
          throw Error('unexpected replace')
        },
      },
    },
    hooks: {
      session: { getSnapshot: () => ({ sessionId: 'A', openState: 'open', removed }) },
      input: { getSnapshot: () => ({ phase }) },
    },
  }
  let live = target
  const source = { getSnapshot: () => live }
  const q = snapshotQuote({ text: '{}', json: true })
  live = { ...target, key: 'B' }
  assert.equal(addQuote(source, target, q), 'shareChanged')
  live = { ...target }
  assert.equal(addQuote(source, target, q), 'shareChanged')
  live = target
  phase = 'sending'
  assert.equal(addQuote(source, target, q), 'shareBusy')
  phase = 'plain'
  removed = true
  assert.equal(addQuote(source, target, q), 'shareUnavailable')
  removed = false
  assert.equal(calls.length, 0)
  assert.equal(addQuote(source, target, q), null)
  assert.deepEqual(calls, [[q.quote, q.summary]])
})
