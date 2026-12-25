import { test } from 'node:test'
import assert from 'node:assert/strict'
import { latest } from '../src/client/store.js'
import { decode, encode } from '../src/client/request.js'
import { parse } from '../src/shared/curl.js'
import { exportSpec } from '../src/client/download.js'
import { findJson, indexJson, findRanges } from '../src/client/json.js'
import { createWorkspace } from '../src/client/workspace.js'
import { send } from '../src/host/index.js'
import http from 'node:http'
import { once } from 'node:events'

function fixture() {
  const data = new Map()
  return () =>
    latest(() => ({
      getItem: (k) => data.get(k),
      setItem: (k, v) => data.set(k, v),
      removeItem: (k) => data.delete(k),
    }))
}
test('failed requests, timeout and cancellation keep previous HTTP result until a real response', () => {
  const open = fixture(),
    a = open(),
    old = { status: 200, headers: '', raw: 'ok' }
  a.edit('curl https://example.test')
  a.finish(a.start(), old)
  for (const reason of ['network', 'timeout', 'cancel']) {
    const ac = a.start()
    assert.equal(a.read().result, old)
    if (reason === 'cancel') a.cancel()
    a.finish(ac, null, reason)
    assert.equal(a.read().result, old)
    assert.equal(a.read().error, reason)
    assert.deepEqual(open().read().result, old)
  }
  a.finish(a.start(), { ...old, status: 500 })
  assert.equal(a.read().result.status, 500)
  assert(!a.read().error)
})
test('duplicate and managed rows retain spelling, order and disabled positions after restore', () => {
  const open = fixture(),
    a = open()
  const text = `curl https://example.test -H 'X-Z: one' -H 'Connection: keep-alive' -H 'x-Z: two' -H 'X-A: three'`
  const f = decode(text)
  assert.deepEqual(f.headers, [
    ['X-Z', 'one'],
    ['Connection', 'keep-alive'],
    ['x-Z', 'two'],
    ['X-A', 'three'],
  ])
  a.toggleRows(f, 'headers', false, 3)
  a.flush()
  const restored = open().read().form
  assert.deepEqual(restored.headers, [...f.headers.slice(0, 3), ['X-A', 'three', false]])
  assert.equal(parse(encode(restored)).headers.get('x-z'), 'one, two')
})
test('CRLF continuation and quoted body keep distinct semantics', () => {
  const text = `curl https://example.test \\\r\n --data-raw 'hello\r\nworld\r\n'`
  assert.equal(parse(text).body, 'hello\r\nworld\r\n')
  assert.equal(parse(encode(decode(text))).body, 'hello\r\nworld\r\n')
})
test('sparse hits in a long line keep exact count and a bounded highlight window', () => {
  const line = 'a '.repeat(50000),
    search = findJson(indexJson(line), 'a')
  assert.equal(search.total, 50000)
  for (const index of [0, 25000, 49999]) {
    const ranges = findRanges(line, search, 0, index)
    assert(ranges.length <= 256)
    assert.equal(ranges.find((r) => r.current).start, index * 2)
  }
})
test('binary MIME blocks body download even if text looks like JSON', () => {
  const result = { headers: 'Content-Type: application/octet-stream', raw: '{}' }
  for (const tab of ['pretty', 'raw']) assert.equal(exportSpec(result, tab).blocked, 'binary')
  assert.equal(exportSpec(result, 'headers').ext, 'txt')
})
test('background failure preserves the reading state; next HTTP response resets it', async (t) => {
  const local = {
    getItem: (k) => (k === 'dsh.curvo.restore-tabs' ? '0' : null),
    setItem() {},
    removeItem() {},
  }
  const w = createWorkspace({ local, open: async () => ({ getIndex: () => null, dispose() {} }) })
  await w.ready
  t.after(() => w.dispose())
  const a = w.current(),
    previous = { raw: '{}', status: 200, headers: '' }
  a.store.edit('curl https://example.test')
  a.store.finish(w.start(a), previous)
  const ui = a.ui
  ui.json = { term: 'name' }
  w.view(a, 'view', 'headers')
  const ac = w.start(a)
  w.add()
  const b = w.current()
  a.store.finish(ac, null, 'timeout')
  assert.equal(w.current(), b)
  assert.equal(a.store.read().result, previous)
  assert.equal(a.ui, ui)
  assert.equal(a.view, 'headers')
  assert.equal(a.unread, 'error')
  a.store.finish(w.start(a), { ...previous, status: 404 })
  assert.notEqual(a.ui, ui)
  assert.equal(a.view, 'pretty')
  assert.equal(a.store.read().result.status, 404)
})
test('local echo verifies actual request bytes including trailing CRLF', async () => {
  const server = http.createServer(async (req, res) => {
    const chunks = []
    for await (const c of req) chunks.push(c)
    res.end(Buffer.concat(chunks))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    const body = '甲\r\n乙\r\n'
    const response = await send(
      `curl http://127.0.0.1:${server.address().port}/ --data-raw '${body}'`,
      AbortSignal.timeout(3000),
    )
    assert.equal(response.raw, body)
    assert.equal(response.bytes, Buffer.byteLength(body))
  } finally {
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
  }
})
