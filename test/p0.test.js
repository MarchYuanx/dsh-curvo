import { test } from 'node:test'
import assert from 'node:assert/strict'
import { setTimeout as wait } from 'node:timers/promises'
import { latest } from '../src/client/store.js'
import { decode, withParams, copyPair } from '../src/client/request.js'
import { exportName } from '../src/client/download.js'

const req = 'dsh.curvo.request.v2',
  res = 'dsh.curvo.response.v2',
  old = 'dsh.curvo.latest.v1'
const url = 'https://example.test/orders?filter=a%20b&flag&x=1&x=%2f#section'
const text = `curl '${url}'`
function setup() {
  const map = new Map(),
    writes = []
  const db = {
    getItem: (k) => map.get(k),
    removeItem: (k) => map.delete(k),
    setItem(k, v) {
      writes.push(k)
      map.set(k, v)
    },
  }
  return { map, writes, open: () => latest(() => db) }
}
test('export name belongs to original response after reopening, never includes query', () => {
  const { open, map } = setup(),
    a = open()
  a.edit(text)
  a.finish(a.start(), { raw: '{}', headers: '', request: { url } })
  a.edit('curl https://example.test/users')
  a.dispose()
  const b = open().read()
  assert.match(b.text, /users/)
  assert.equal(b.result.exportStem, 'orders')
  assert.match(exportName(undefined, 'raw', 'json', new Date(), b.result.exportStem), /^orders_/)
  assert(!map.get(res).includes('filter'))
})
test('query edits and toggles retain bare keys, escaping, order and fragment after reopen', () => {
  const { open } = setup(),
    a = open()
  a.edit(text)
  a.toggleRows(decode(text), 'query', false, 2)
  assert.equal(a.read().form.url, url.replace('&x=1', ''))
  a.dispose()
  const b = open()
  b.toggleRows(b.read().form, 'query', true, 2)
  assert.equal(b.read().form.url, url)
  const f = b.read().form
  f.query[2] = copyPair(f.query[2], ['x', 'new & value'])
  assert.equal(withParams(f.url, f.query), url.replace('x=1', 'x=new%20%26%20value'))
  b.toggleRows(f, 'query', false, 3)
  b.dispose()
  const c = open()
  c.toggleRows(c.read().form, 'query', true, 3)
  assert.equal(c.read().form.url, f.url.replace('x=1', 'x=new%20%26%20value'))
  c.dispose()
})
test('incomplete draft never replaces last valid request; clear cancels pending writes', () => {
  const { open, map } = setup(),
    a = open()
  a.edit(text)
  a.edit(text + ` -H 'Authorization: sample-only`)
  a.dispose()
  assert.equal(open().read().text, text)
  assert(!map.get(req).includes('sample-only'))
  const b = open()
  b.edit(text)
  b.clear()
  b.dispose()
  assert(!map.has(req))
})
test('ten edits after a 2 MiB response produce one draft write and zero response writes', async () => {
  const { open, writes } = setup(),
    a = open()
  a.edit(text)
  a.finish(a.start(), { raw: 'x'.repeat(2097152), headers: '', request: { url } })
  writes.length = 0
  for (let i = 0; i < 10; i++) a.edit('curl https://example.test/' + i)
  assert.deepEqual(writes, [])
  await wait(420)
  assert.deepEqual(writes, [req])
  assert.equal(open().read().result.raw.length, 2097152)
})
test('migrate v1 once without assigning a guessed filename to an old response', () => {
  const { open, map } = setup()
  map.set(old, JSON.stringify({ text, result: { raw: '{}', headers: '' } }))
  const a = open()
  assert.equal(a.read().result.raw, '{}')
  assert(map.has(req) && map.has(res) && !map.has(old))
  assert(!open().read().result.exportStem)
})
