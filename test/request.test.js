import { test } from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { once } from 'node:events'
import { send, parse } from '../src/host/index.js'
import { latest } from '../src/client/store.js'
import { decode, encode, withParams, typeOf, typedHeaders } from '../src/client/request.js'

test('clearing an edited query row omits it without rewriting untouched empty fields', () => {
  const f = decode("curl 'https://example.test/?q=abc&flag&=&x=1#part'")
  for (const row of f.query.slice(0, 2)) row[0] = row[1] = ''
  assert.equal(withParams(f.url, f.query), 'https://example.test/?=&x=1#part')
})

test('duplicate params, disabled headers, restored rows and safe history', () => {
  const db = new Map(),
    storage = () => ({
      getItem: (k) => db.get(k),
      setItem: (k, v) => db.set(k, v),
      removeItem: (k) => db.delete(k),
    })
  const f = decode(`curl 'https://example.test/?a=1&a=2#section' -H 'X-Test: demo'`)
  f.query[0].push(false)
  f.url = withParams(f.url, f.query)
  f.headers[0].push(false)
  f.headers.push(['Authorization', 'sample-only', false])
  const text = encode(f)
  assert.equal(f.url, 'https://example.test/?a=2#section')
  assert(!text.includes('demo'))
  const store = latest(storage)
  store.edit(text, f)
  store.flush()
  assert(!JSON.stringify([...db]).includes('sample-only'))
  const restored = latest(storage).read().form
  assert.deepEqual(restored.query, f.query)
  assert.deepEqual(restored.headers, [['X-Test', 'demo', false]])
  restored.query[0][2] = true
  assert.equal(withParams(f.url, restored.query), 'https://example.test/?a=1&a=2#section')
})
test('editing headers and replacing or deleting the draft preserves the last response until send or clear', () => {
  const db = new Map(),
    storage = () => ({
      getItem: (k) => db.get(k),
      setItem: (k, v) => db.set(k, v),
      removeItem: (k) => db.delete(k),
    })
  const a = latest(storage),
    text = `curl https://example.test -H 'X-Test: old'`
  const result = { raw: '{"ok":true}', headers: 'x-result: yes', status: 200 }
  a.edit(text)
  a.finish(a.start(), result)
  const f = decode(text)
  f.headers[0] = ['X-New', 'updated']
  a.edit(encode(f), f)
  assert.equal(a.read().result, result)
  assert.equal(parse(a.read().text).headers.get('x-new'), 'updated')
  for (const draft of ['', 'curl --', 'curl https://example.test/next']) {
    a.edit(draft)
    assert.equal(a.read().result, result)
    assert.deepEqual(latest(storage).read().result, result)
  }
  const ac = a.start()
  assert.equal(a.read().result, result)
  a.finish(ac, { ...result, status: 201 })
  assert.equal(a.read().result.status, 201)
  a.clear()
  assert.equal(a.read().result, null)
  assert.equal(a.read().text, '')
  assert.equal(latest(storage).read().result, null)
})
test('single and bulk toggles update the next request without clearing the last response', () => {
  const db = new Map(),
    storage = () => ({
      getItem: (k) => db.get(k),
      setItem: (k, v) => db.set(k, v),
      removeItem: (k) => db.delete(k),
    })
  const a = latest(storage),
    text = `curl 'https://example.test/?a=1&b=2' -H 'X-Test: demo' -H 'X-Other: ok'`
  const result = { raw: '{"ok":true}', headers: 'x-result: yes', status: 200 }
  a.edit(text)
  a.finish(a.start(), result)
  function toggle(name, on, i) {
    a.toggleRows(a.read().form || decode(text), name, on, i)
    assert.equal(a.read().result, result)
    assert.deepEqual(latest(storage).read().result, result)
    return parse(a.read().text)
  }
  assert(!toggle('headers', false, 0).headers.has('x-test'))
  assert.equal(toggle('headers', true, 0).headers.get('x-test'), 'demo')
  assert.equal([...toggle('headers', false).headers].length, 0)
  assert.equal([...toggle('headers', true).headers].length, 2)
  assert.equal(toggle('query', false, 0).url.search, '?b=2')
  assert.equal(toggle('query', false).url.search, '')
  assert.equal(toggle('query', true).url.search, '?a=1&b=2')
})
test('format detection and changes preserve previous response and body bytes', () => {
  const a = latest(() => ({ getItem() {}, setItem() {}, removeItem() {} }))
  const text = `curl https://example.test -H 'Content-Type: application/problem+json; charset=utf-8' --data-raw '{"a":1}'`
  const f = decode(text)
  assert.equal(typeOf(f.headers), 'json')
  a.edit(text)
  const result = { raw: '{}', headers: '' }
  a.finish(a.start(), result)
  for (const [key, mime] of Object.entries({
    plain: 'text/plain',
    xml: 'application/xml',
    html: 'text/html',
    json: 'application/json',
    formData: 'application/x-www-form-urlencoded',
  })) {
    a.setType(f, key)
    const p = parse(a.read().text)
    assert.equal(p.headers.get('content-type'), mime)
    assert.equal(p.body, f.body)
    assert.equal(a.read().result, result)
  }
})
test('HTTP echo: excluded Content-Type and custom header are absent on the wire', async () => {
  const server = http.createServer(async (q, r) => {
    let body = ''
    for await (const c of q) body += c
    r.end(JSON.stringify([q.url, q.headers['content-type'], q.headers['x-skip'], body]))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    const f = decode(`curl http://127.0.0.1:${server.address().port}/?a=1 --json '{}'`)
    f.headers = typedHeaders(f.headers, 'noType')
    f.headers.push(['X-Skip', 'test', false])
    const r = await send(encode(f), AbortSignal.timeout(3000))
    assert.deepEqual(JSON.parse(r.raw), ['/?a=1', null, null, '{}'])
    assert.equal(Object.hasOwn(r, 'request'), false)
  } finally {
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
  }
})
