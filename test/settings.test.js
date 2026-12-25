import { test } from 'node:test'
import assert from 'node:assert/strict'
import { apply } from '../src/host/index.js'
import { latest } from '../src/client/store.js'
import { decode } from '../src/client/request.js'

const old = 'dsh.api-desk.latest.v1',
  key = 'dsh.curvo.request.v2'
const text = `curl https://example.test -H 'X-Example: test' -H 'Authorization: sample-only' -b 'a=sample-only'`
const result = {
  raw: '{"example":1}',
  headers: 'set-cookie: sample-only\nx-example: 1',
  request: { body: 'sample-only' },
  status: 200,
  bytes: 13,
  ms: 1,
}
function fixture() {
  const m = new Map([[old, JSON.stringify({ text, result })]])
  const storage = () => ({
    getItem: (k) => m.get(k),
    setItem: (k, v) => m.set(k, v),
    removeItem: (k) => m.delete(k),
  })
  let record, handler, dispose
  const origin = 'http://127.0.0.1:12345'
  apply({
    effect: (f) => (dispose = f()),
    webServer: {
      getOrigin: () => origin,
      register: (r) => {
        handler = r.handler
        return () => {}
      },
    },
    credentials: {
      modifyRecord: async (k, fn) => {
        assert.equal(k, 'curvo/latest')
        record = (await fn(record)) ?? record
      },
      readRecord: async () => record,
    },
  })
  async function transfer(action, ref, headers) {
    let reply
    await handler(
      {
        headers: { origin, 'x-curvo': 'send', 'x-curvo-operation': 'vault' },
        method: 'POST',
        socket: { remoteAddress: '127.0.0.1' },
        async *[Symbol.asyncIterator]() {
          yield Buffer.from(JSON.stringify({ action, ref, headers }))
        },
      },
      {
        once() {},
        writeHead(status) {
          assert.equal(status, 200)
        },
        end(data) {
          reply = JSON.parse(data)
        },
      },
      { principal: { kind: 'owner' } },
    )
    return reply
  }
  return { m, open: () => latest(storage, transfer), stored: () => record?.payload, dispose }
}
test('migrate latest, never store raw credentials or request metadata in local history', () => {
  const { m, open, dispose } = fixture(),
    a = open()
  assert(!m.has(old))
  assert(!m.get(key).includes('sample-only'))
  assert.equal(a.read().text, text)
  const b = open()
  assert.equal(b.read().result.raw, result.raw)
  assert.equal(b.read().result.headers, 'x-example: 1')
  assert(!b.read().text.includes('sample-only'))
  assert(b.read().text.includes('X-Example'.toLowerCase()))
  dispose()
})
test('cURL is visible by default independently of header masking and storage', () => {
  const { m, open, dispose } = fixture()
  m.set('dsh.curvo.settings.v1', JSON.stringify({ mask: true }))
  const a = open()
  assert.equal(a.read().prefs.maskCurl, false)
  assert.equal(a.read().prefs.mask, true)
  assert.equal(a.read().prefs.secrets, false)
  a.configure('maskCurl', true)
  assert.equal(open().read().prefs.maskCurl, true)
  dispose()
})
test('reset restores defaults, preserves normal data and removes saved sensitive headers', async () => {
  const { open, stored, dispose } = fixture(),
    a = open(),
    defaults = { ...a.read().prefs }
  assert.equal(defaults.mask, false)
  assert.equal(defaults.maskCurl, false)
  a.configure('maskCurl', true)
  a.configure('mask', true)
  a.configure('secrets', true)
  await a.settled()
  assert(stored())
  a.reset()
  await a.settled()
  assert(!stored())
  const restored = open().read()
  assert.deepEqual(restored.prefs, defaults)
  assert.equal(restored.result.raw, result.raw)
  assert(restored.text.includes('example.test'))
  assert(!restored.text.includes('sample-only'))
  dispose()
})
test('legacy temporary mode migrates to both history switches off', () => {
  const { open, m, dispose } = fixture()
  m.set('dsh.curvo.settings.v1', JSON.stringify({ temp: true, remember: true, responses: true }))
  const a = open()
  a.edit(text)
  a.finish(a.start(), result)
  assert(!m.has(key))
  assert(!open().read().prefs.remember)
  assert(!open().read().prefs.responses)
  assert(!('temp' in a.read().prefs))
  dispose()
})
test('independent request and response preferences and clear', () => {
  const { m, open, dispose } = fixture(),
    a = open()
  a.configure('remember', false)
  assert(!open().read().text)
  assert(open().read().result)
  a.configure('remember', true)
  a.configure('responses', false)
  assert(open().read().text)
  assert(!open().read().result)
  a.configure('remember', false)
  a.edit(text)
  assert(!m.has(key))
  a.configure('remember', true)
  a.clear()
  assert(!m.has(key))
  assert.equal(open().read().prefs.responses, false)
  dispose()
})
test('explicit opt-in uses credential service; disabling removes saved values', async () => {
  const { m, open, stored, dispose } = fixture(),
    a = open()
  a.configure('secrets', true)
  await a.settled()
  assert(!a.read().failed)
  assert(stored())
  assert(!m.get(key).includes('sample-only'))
  const b = open()
  await b.settled()
  assert.equal(decode(b.read().text).headers.length, 3)
  b.configure('secrets', false)
  await b.settled()
  assert(!stored())
  assert(!open().read().text.includes('sample-only'))
  dispose()
})
