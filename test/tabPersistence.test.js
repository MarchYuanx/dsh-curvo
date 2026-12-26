import { test } from 'node:test'
import assert from 'node:assert/strict'
import { openTabStorage } from '../src/client/tabPersistence.js'

// Node has no indexedDB. Exercise the real adapter against an asynchronous
// transaction fixture, with cloned values and all-or-nothing writes.
function fixture() {
  let records = new Map()
  const writes = [],
    errors = []
  let quota = false
  const db = {
    close() {},
    createObjectStore() {},
    transaction() {
      const ops = [],
        tx = {
          objectStore: () => ({
            getAll: () => ({ result: structuredClone([...records.values()]) }),
            put(record, key) {
              const copy = structuredClone(record)
              ops.push((next) => {
                writes.push(key)
                next.set(JSON.stringify(key), copy)
              })
            },
            delete(key) {
              ops.push((next) => {
                if (key?.range) {
                  for (const [k, value] of next) if (value.id === key.range) next.delete(k)
                } else next.delete(JSON.stringify(key))
              })
            },
            clear() {
              ops.push((next) => next.clear())
            },
          }),
        }
      queueMicrotask(() => {
        if (quota && ops.length) {
          tx.error = new Error('quota')
          tx.onabort()
          return
        }
        const next = new Map(records)
        for (const op of ops) op(next)
        records = next
        tx.oncomplete()
      })
      return tx
    },
  }
  const options = {
    onError: (error) => errors.push(error),
    factory: {
      open() {
        const request = { result: db }
        queueMicrotask(() => request.onsuccess())
        return request
      },
    },
    keyRange: {
      bound(start, end, lowerOpen, upperOpen) {
        assert.deepEqual(end, [start[0], []])
        assert.equal(lowerOpen, false)
        assert.equal(upperOpen, true)
        return { range: start[0] }
      },
    },
  }
  return { open: () => openTabStorage(options), writes, errors, setQuota: (flag) => (quota = flag) }
}

const index = () => ({
  active: 'primary',
  tabs: ['primary', 'other'].map((id) => ({ id, title: id, tab: 'curl', view: 'pretty' })),
})
test('index and isolated tab records survive re-opening without rewriting large responses', async () => {
  const { open, writes } = fixture(),
    db = await open()
  const first = db.forTab('primary'),
    second = db.forTab('other')
  assert.equal(db.getIndex(), null)
  const snapshot = index()
  db.setIndex(snapshot)
  snapshot.tabs[0].title = 'changed'
  db.getIndex().tabs.pop()
  assert.deepEqual(db.getIndex(), index())
  const raw = 'x'.repeat(2097152)
  first.setItem('response', raw)
  first.setItem('response', raw)
  first.setItem('draft', 'first')
  second.setItem('draft', 'second')
  db.setIndex({ ...index(), active: 'other' })
  assert.equal(first.getItem('draft'), 'first')
  await db.dispose()
  assert.equal(writes.filter((k) => k[1] === 'response').length, 1)
  const restored = await open()
  assert.equal(restored.getIndex().active, 'other')
  assert.equal(restored.forTab('primary').getItem('response').length, raw.length)
  assert.equal(restored.forTab('other').getItem('draft'), 'second')
  await restored.dispose()
})
test('tab index persists only opaque card digests, never raw conversation ids', async () => {
  const { open } = fixture(),
    db = await open(),
    state = index()
  state.tabs[0].draftId = 'b'.repeat(64)
  state.tabs[1].draftId = '["example-session","call"]'
  db.setIndex(state)
  await db.dispose()
  const next = await open()
  const saved = next.getIndex()
  assert.equal(saved.tabs[0].draftId, state.tabs[0].draftId)
  assert(!saved.tabs[1].draftId)
  await next.dispose()
})
test('remove and clear prevent delayed writes by stale tab adapters', async () => {
  const { open } = fixture(),
    db = await open()
  db.setIndex(index())
  const a = db.forTab('primary'),
    b = db.forTab('other')
  a.setItem('draft', 'draft')
  a.setItem('response', 'data')
  b.setItem('draft', 'kept')
  db.remove('primary')
  a.setItem('draft', 'late')
  assert.equal(a.getItem('draft'), null)
  assert.equal(await db.settled(), true)
  const again = await open()
  assert.equal(again.getIndex().active, 'other')
  assert.equal(again.forTab('primary').getItem('response'), null)
  assert.equal(again.forTab('primary').getItem('draft'), null)
  assert.equal(again.forTab('other').getItem('draft'), 'kept')
  await again.dispose()
  db.clear()
  b.setItem('draft', 'late')
  await db.dispose()
  const empty = await open()
  assert.equal(empty.getIndex(), null)
  assert.equal(empty.forTab('other').getItem('draft'), null)
  await empty.dispose()
})
test('quota failure reports errors and allows retry without losing in-memory data', async () => {
  const { open, errors, setQuota } = fixture(),
    db = await open(),
    tab = db.forTab('primary')
  setQuota(true)
  tab.setItem('draft', 'value')
  assert.equal(await db.settled(), false)
  assert.equal(errors[0].message, 'quota')
  assert.equal(tab.getItem('draft'), 'value')
  setQuota(false)
  db.forTab('primary').setItem('draft', 'value')
  await db.dispose()
  const again = await open()
  assert.equal(again.forTab('primary').getItem('draft'), 'value')
  again.forTab('primary').removeItem('draft')
  await again.dispose()
  const empty = await open()
  assert.equal(empty.forTab('primary').getItem('draft'), null)
  await empty.dispose()
})
test('reject startup when browser storage is unavailable', async () => {
  await assert.rejects(openTabStorage({ factory: null }), /IndexedDB unavailable/)
})
