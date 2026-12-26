import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createWorkspace, autoTitle } from '../src/client/workspace.js'

function fixture({ fresh = false } = {}) {
  const memory = () => {
    const data = new Map()
    return {
      get length() {
        return data.size
      },
      key: (i) => [...data.keys()][i] ?? null,
      getItem: (k) => data.get(k) ?? null,
      setItem: (k, v) => data.set(k, v),
      removeItem: (k) => data.delete(k),
    }
  }
  const local = memory(),
    rows = new Map(),
    vault = new Map()
  let index = null
  // Exercise single-tab behavior under an explicit opt-out, not the default.
  if (!fresh) local.setItem('dsh.curvo.restore-tabs', '0')
  const db = {
    getIndex: () => index,
    setIndex: (value) => (index = structuredClone(value)),
    forTab(id) {
      if (!rows.has(id)) rows.set(id, memory())
      return rows.get(id)
    },
    remove: (id) => rows.delete(id),
    clear(next = null) {
      rows.clear()
      index = structuredClone(next)
    },
    settled: async () => true,
    dispose() {},
  }
  async function transfer(action, ref, headers, id) {
    if (action === 'save') vault.set(id, { ref, headers })
    if (action === 'load') {
      assert.equal(vault.get(id)?.ref, ref)
      return vault.get(id)
    }
    if (action === 'clear' && vault.get(id)?.ref === ref) vault.delete(id)
  }
  async function open(options = {}) {
    const w = createWorkspace({ local, transfer, open: async () => db, ...options })
    await w.ready
    return w
  }
  return { open, local, rows, vault, db, transfer }
}
test('reimport plus undo keeps the new card owner and the independent edited copy', async (t) => {
  const { open } = fixture(),
    w = await open()
  t.after(() => w.dispose())
  const d = { title: 'Demo', text: request(1) }
  w.openDraft('card', d)
  const a = w.current()
  a.store.edit(request(2))
  w.close([a.id])
  w.openDraft('card', d)
  const b = w.current()
  w.reopen()
  assert.equal(w.current().store.read().text, request(2))
  w.openDraft('card', d)
  assert.equal(w.current(), b)
  assert.equal(w.read().tabs.filter((x) => x.draftId === 'card').length, 1)
})
test('clearing a card releases the association without replacing subsequent edits', async (t) => {
  const w = await fixture().open()
  t.after(() => w.dispose())
  const d = { title: 'Demo', text: request(1) }
  w.openDraft('card', d)
  const a = w.current()
  a.store.clear()
  a.store.edit(request(3))
  w.openDraft('card', d)
  assert.notEqual(w.current(), a)
  assert.equal(a.store.read().text, request(3))
})
test('saved draft association survives restart without storing chat identifiers', async (t) => {
  const { open, db } = fixture({ fresh: true }),
    w = await open(),
    d = { title: 'Demo', text: request(1) },
    key = 'a'.repeat(64)
  w.openDraft(key, d)
  w.current().store.edit(request(2))
  await w.settled()
  w.dispose()
  const next = await open()
  t.after(() => next.dispose())
  next.openDraft(key, d)
  assert.equal(next.read().tabs.length, 2)
  assert.equal(next.current().store.read().text, request(2))
  next.configure('remember', false)
  assert(!JSON.stringify(db.getIndex()).includes(key))
})
test('split ratio persists independently of tabs and resets to 40 percent', async () => {
  const { open, local } = fixture()
  const first = await open()
  const layout = first.read().shared
  assert.equal(layout.part, 40)
  layout.part = 30.5
  layout.savePart()
  first.add()
  assert.equal(first.read().shared.part, 30.5)
  first.dispose()
  const next = await open()
  assert.equal(next.read().shared.part, 30.5)
  next.configure('reset')
  await next.settled()
  assert.equal(next.read().shared.part, 40)
  assert.equal(local.getItem('dsh.curvo.split.v1'), null)
  next.dispose()
  local.setItem('dsh.curvo.split.v1', '101')
  const reopened = await open()
  assert.equal(reopened.read().shared.part, 40)
  reopened.dispose()
})
test('fresh workspaces restore by default, honor explicit off and reset to on', async () => {
  const { open } = fixture({ fresh: true })
  const w = await open()
  assert(w.read().restore)
  w.add()
  w.current().store.edit(request(2))
  await w.settled()
  w.dispose()
  const next = await open()
  assert.equal(next.read().tabs.length, 2)
  assert.equal(next.current().store.read().text, request(2))
  next.configure('restoreTabs', false)
  await next.settled()
  next.dispose()
  const single = await open()
  assert(!single.read().restore)
  single.configure('reset')
  await single.settled()
  assert(single.read().restore)
  single.dispose()
})
test('default migration preserves the original draft and privacy preferences', async () => {
  const { open, local } = fixture({ fresh: true })
  local.setItem('dsh.curvo.request.v2', JSON.stringify({ text: request(1) }))
  local.setItem('dsh.curvo.settings.v1', JSON.stringify({ responses: false }))
  const w = await open()
  assert(w.read().restore)
  assert.equal(w.current().store.read().text, request(1))
  assert(!w.current().store.read().prefs.responses)
  w.dispose()
})
for (const multi of [false, true])
  test(`clear local data removes drafts, undo and credentials but keeps preferences (multi=${multi})`, async () => {
    const { open, local, vault, db } = fixture(),
      w = await open()
    local.setItem('unrelated', 'keep')
    w.configure('timeout', 57)
    w.configure('secrets', true)
    w.configure('restoreTabs', multi)
    await w.settled()
    const a = w.current()
    a.store.edit(request(1) + ` -H 'Authorization: sample-only'`)
    a.store.finish(w.start(a), result('old'))
    w.add()
    w.current().store.edit(request(2))
    w.add()
    w.close([w.current().id])
    await w.settled()
    assert(w.read().undo)
    assert(vault.size)
    w.current().store.edit(request(3))
    assert(await w.clearLocal())
    w.reopen()
    assert.equal(w.read().tabs.length, 1)
    assert(!w.current().store.read().text)
    assert.equal(vault.size, 0)
    assert(!w.read().undo)
    assert.equal(local.getItem('unrelated'), 'keep')
    assert(!local.getItem(requestKey))
    assert(!local.getItem(responseKey))
    assert(!db.forTab(a.id).getItem(requestKey))
    w.dispose()
    const next = await open()
    assert.equal(next.read().restore, multi)
    assert.equal(next.current().store.read().prefs.timeout, 57)
    assert(next.current().store.read().prefs.secrets)
    assert(!next.current().store.read().result)
    assert(!next.current().store.read().text)
    next.dispose()
  })
test('clear refuses a running request and reports incomplete credential cleanup until retry', async () => {
  const { open, transfer, vault } = fixture()
  let offline = true
  const w = await open({
    transfer: async (...args) => {
      if (offline && args[0] === 'clear') throw Error('offline')
      return transfer(...args)
    },
  })
  w.configure('secrets', true)
  const a = w.current()
  a.store.edit(request(1) + ` -H 'Authorization: sample-only'`)
  const ac = w.start(a)
  assert.equal(await w.clearLocal(), false)
  assert(!ac.signal.aborted)
  a.store.finish(ac, result('ok'))
  await w.settled()
  assert.equal(await w.clearLocal(), false)
  assert(w.read().failed)
  assert(vault.size)
  offline = false
  assert(await w.clearLocal())
  assert.equal(vault.size, 0)
  w.dispose()
})
test('failed migration preserves the last valid record and supports retry', async () => {
  const { open, db, local } = fixture(),
    w = await open()
  w.current().store.edit(request(1))
  w.flush()
  db.settled = async () => false
  w.configure('restoreTabs', true)
  await w.settled()
  assert.equal(w.read().restore, false)
  assert(w.read().failed)
  assert(local.getItem('dsh.curvo.request.v2'))
  db.settled = async () => true
  w.configure('restoreTabs', true)
  await w.settled()
  assert(w.read().restore)
  assert(!w.read().failed)
  const write = local.setItem
  local.setItem = (k, v) => {
    if (k === 'dsh.curvo.request.v2') throw Error('quota')
    write(k, v)
  }
  w.configure('restoreTabs', false)
  assert(w.read().failed)
  assert(w.read().restore)
  assert(db.getIndex())
  assert.equal(local.getItem('dsh.curvo.restore-tabs'), '1')
  w.dispose()
})
const result = (raw) => ({ raw, status: 200, headers: '', bytes: raw.length, ms: 1 })
const request = (i) =>
  `curl 'https://example.test/api/v1/orders/${i}?q=1' -H 'X-Example: ${i}' --json '{"i":${i}}'`
test('ten independent drafts, five concurrent sends and out-of-order completion', async () => {
  const w = await fixture().open(),
    running = []
  for (let i = 0; i < 10; i++) {
    if (i) w.add()
    const tab = w.current()
    tab.store.edit(request(i))
    const ac = w.start(tab)
    if (i < 5) running.push([tab, ac])
    else assert.equal(ac, null)
  }
  assert.equal(w.add(), 'rtLimit')
  assert.equal(w.read().running, 5)
  const last = w.current()
  running[0][0].store.cancel()
  assert(running[0][1].signal.aborted)
  assert(!running[1][1].signal.aborted)
  for (const [tab, ac] of running.reverse()) tab.store.finish(ac, result(tab.id))
  assert.equal(w.current(), last)
  assert.equal(w.read().running, 0)
  for (const [tab] of running) {
    assert.equal(tab.unread, 'ok')
    w.select(tab.id)
    assert.equal(w.current().store.read().result.raw, tab.id)
    assert.equal(tab.unread, null)
  }
  w.dispose()
})
test('closing cancels, ignores late completion, and undo never re-sends', async () => {
  const w = await fixture().open(),
    a = w.current()
  a.store.edit(request(1))
  const ac = w.start(a)
  w.close([a.id])
  assert(ac.signal.aborted)
  assert.equal(w.current().store.read().text, '')
  a.store.finish(ac, result('late'))
  w.reopen()
  assert.equal(w.read().tabs.length, 1)
  assert.equal(w.current().store.read().text, request(1))
  assert(!w.current().store.read().result)
  assert(!w.read().running)
  w.dispose()
})
test('duplicate copies editable fields but not sensitive headers or responses', async () => {
  const w = await fixture().open(),
    a = w.current()
  a.store.edit(request(1) + ` -H 'Authorization: sample-only'`)
  a.store.finish(w.start(a), result('old'))
  w.add(a)
  const b = w.current()
  assert(!b.store.read().text.includes('sample-only'))
  assert.match(b.store.read().text, /X-Example/i)
  assert(!b.store.read().result)
  b.store.edit(request(3))
  assert.equal(a.store.read().result.raw, 'old')
  assert.match(a.store.read().text, /sample-only/)
  w.dispose()
})
test('single-record upgrade, opt-in restore, per-tab credentials, shared privacy and disabling restore', async () => {
  const { open, local, rows, vault } = fixture()
  local.setItem('dsh.curvo.request.v2', JSON.stringify({ text: request(1) }))
  const w = await open()
  assert(!w.read().restore)
  const a = w.current()
  assert.equal(a.store.read().text, request(1))
  w.add()
  const b = w.current()
  b.store.edit(request(2))
  await w.settled()
  assert.equal(rows.size, 0)
  w.configure('restoreTabs', true)
  await w.settled()
  w.configure('secrets', true)
  for (const [i, tab] of [a, b].entries()) {
    tab.store.edit(request(i) + ` -H 'Authorization: sample-${i}'`)
    tab.store.finish(w.start(tab), result(`reply-${i}`))
  }
  w.rename(b.id, 'Orders')
  w.move(b.id, a.id)
  w.view(b, 'tab', 'params')
  await w.settled()
  assert.equal(vault.size, 2)
  for (const item of rows.values()) assert(!item.getItem('dsh.curvo.request.v2').includes('sample-'))
  w.dispose()
  const next = await open()
  await next.settled()
  assert.equal(next.current().id, b.id)
  assert.equal(next.current().tab, 'params')
  assert.equal(next.read().tabs[0].title, 'Orders')
  assert.match(next.current().store.read().text, /sample-1/)
  assert.equal(next.current().store.read().result.raw, 'reply-1')
  next.select(a.id)
  assert.match(next.current().store.read().text, /sample-0/)
  next.configure('secrets', false)
  await next.settled()
  assert.equal(vault.size, 0)
  next.configure('responses', false)
  next.configure('restoreTabs', false)
  await next.settled()
  next.dispose()
  const last = await open()
  assert.equal(last.read().tabs.length, 1)
  assert(!last.current().store.read().result)
  assert.equal(rows.size, 0)
  last.dispose()
})
test('tab labels omit query, fragment and long opaque path values', () => {
  assert.equal(autoTitle('https://example.test/api/v1/orders/27?private=1#id', 'New'), 'orders/27')
  assert.equal(autoTitle('https://example.test/api/users/' + 'a'.repeat(50), 'New'), 'users/…')
  assert.equal(autoTitle('', 'New'), 'New')
})

const requestKey = 'dsh.curvo.request.v2',
  responseKey = 'dsh.curvo.response.v2'
test('only a fresh empty tab can take an unassigned single-tab slot', async (t) => {
  const { open } = fixture(),
    w = await open()
  t.after(() => w.dispose())
  const a = w.current()
  w.add()
  const b = w.current()
  b.store.edit(request(2))
  w.close([a.id])
  w.add(b)
  assert(!w.canPersist(b))
  assert(!w.canPersist(w.current()))
  w.add()
  assert(w.canPersist(w.current()))
  w.current().store.edit(request(3))
  w.flush()
  const next = await open()
  assert.equal(next.current().store.read().text, request(3))
  next.dispose()
})
test('closing the last temporary tab creates a saveable blank tab', async (t) => {
  const { open } = fixture(),
    w = await open()
  t.after(() => w.dispose())
  const a = w.current()
  w.add()
  w.close([a.id])
  w.close([w.current().id])
  assert(w.canPersist(w.current()))
})
test('previous responses remain labeled on edit, failure, undo and restart', async (t) => {
  const { open } = fixture(),
    w = await open()
  t.after(() => w.dispose())
  const a = w.current()
  a.store.edit(request(1))
  a.store.finish(w.start(a), result('first'))
  a.store.edit(request(2))
  assert(a.store.read().previousResponse)
  a.store.finish(w.start(a), null, 'timeout')
  w.close([a.id])
  w.reopen()
  assert(w.current().store.read().previousResponse)
  w.flush()
  const next = await open(),
    b = next.current()
  t.after(() => next.dispose())
  assert.equal(b.store.read().result.raw, 'first')
  assert(b.store.read().previousResponse)
  b.store.finish(next.start(b), result('second'))
  assert(!b.store.read().previousResponse)
})
test('closing the saved tab never promotes existing memory-only content', async (t) => {
  const { open, local } = fixture(),
    w = await open()
  t.after(() => w.dispose())
  const a = w.current()
  a.store.edit(request(1))
  w.flush()
  w.add()
  const b = w.current()
  b.store.edit(request(2))
  b.store.finish(w.start(b), result('only in memory'))
  w.close([a.id])
  b.store.edit(request(3))
  w.flush()
  assert(!w.canPersist(b))
  assert(!local.getItem(requestKey))
  assert(!local.getItem(responseKey))
})
test('undo restores ownership to the previously saved tab, not the selected sibling', async (t) => {
  const { open } = fixture(),
    w = await open()
  t.after(() => w.dispose())
  const a = w.current()
  a.store.edit(request(1))
  w.add()
  const b = w.current()
  b.store.edit(request(2))
  w.close([a.id])
  w.reopen()
  const restored = w.current()
  restored.store.edit(request(3))
  w.flush()
  assert(w.canPersist(restored))
  assert(!w.canPersist(b))
  const next = await open()
  assert.equal(next.current().store.read().text, request(3))
  next.dispose()
})
test('unavailable IndexedDB cannot write a competing single-tab history', async () => {
  const { open, local } = fixture(),
    w = await open()
  w.current().store.edit(request(1))
  w.configure('restoreTabs', true)
  await w.settled()
  w.dispose()
  const fallback = await open({
    open: async () => {
      throw Error('offline')
    },
  })
  fallback.current().store.edit(request(2))
  fallback.flush()
  assert(fallback.read().failed)
  assert(!fallback.canPersist(fallback.current()))
  assert.equal(local.getItem(requestKey), null)
  fallback.dispose()
  const next = await open()
  assert.equal(next.current().store.read().text, request(1))
  next.dispose()
})
test('interrupted opt-in rolls back staged records on restart', async () => {
  const { open, rows, db } = fixture(),
    w = await open()
  w.current().store.edit(request(1))
  w.add()
  w.current().store.edit(request(2))
  w.configure('restoreTabs', true)
  w.dispose()
  await w.settled()
  const next = await open()
  await next.settled()
  assert(!next.read().restore)
  assert.equal(next.current().store.read().text, request(1))
  assert.equal(rows.size, 0)
  assert.equal(db.getIndex(), null)
  next.dispose()
})
test('failed cleanup retries after the original tab is gone', async () => {
  const { open, vault, transfer } = fixture()
  let offline = true
  const w = await open({
    transfer: async (...args) => {
      if (offline && args[0] === 'clear') throw Error('offline')
      return transfer(...args)
    },
  })
  w.configure('restoreTabs', true)
  await w.settled()
  w.configure('secrets', true)
  w.add()
  const b = w.current()
  b.store.edit(request(2) + ` -H 'Authorization: sample-only'`)
  await w.settled()
  assert(vault.has(b.id))
  w.close([b.id])
  await w.settled()
  assert(vault.has(b.id))
  w.dispose()
  offline = false
  const next = await open()
  await next.settled()
  assert.equal(vault.size, 0)
  next.dispose()
})
test('interrupted opt-in leaves no credentials for discarded staged tabs', async () => {
  const { open, vault } = fixture(),
    w = await open()
  w.configure('secrets', true)
  w.add()
  const b = w.current()
  b.store.edit(request(3) + ` -H 'Authorization: sample-only'`)
  w.configure('restoreTabs', true)
  w.dispose()
  await w.settled()
  const next = await open()
  await next.settled()
  assert.equal(vault.size, 0)
  next.dispose()
})
test('interrupted opt-out retries database deletion without losing the selected request', async () => {
  const { open, db, rows, local } = fixture()
  const w = await open()
  w.current().store.edit(request(1))
  w.add()
  w.current().store.edit(request(2))
  w.configure('restoreTabs', true)
  await w.settled()
  const clear = db.clear
  db.clear = () => {}
  db.settled = async () => false
  w.configure('restoreTabs', false)
  await w.settled()
  assert(w.read().failed)
  w.dispose()
  assert(local.getItem('dsh.curvo.tabs-migration'))
  db.clear = clear
  db.settled = async () => true
  const next = await open()
  assert.equal(next.current().store.read().text, request(2))
  assert.equal(rows.size, 0)
  assert(!local.getItem('dsh.curvo.tabs-migration'))
  next.dispose()
})
test('bulk undo preserves original owner even when another restored tab was active', async () => {
  const { open } = fixture(),
    w = await open(),
    a = w.current()
  a.store.edit(request(1))
  w.add()
  const b = w.current()
  b.store.edit(request(2))
  w.add()
  w.select(b.id)
  w.close([a.id, b.id])
  w.reopen()
  assert.equal(w.current().store.read().text, request(2))
  assert(!w.canPersist(w.current()))
  assert(w.canPersist(w.read().tabs[0]))
  w.dispose()
  const next = await open()
  assert.equal(next.current().store.read().text, request(1))
  next.dispose()
})
