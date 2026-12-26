import { latest, vault } from './store.js'
import { decode, encode, copyPair, sensitive } from './request.js'
import { openTabStorage } from './tabPersistence.js'

const config = 'dsh.curvo.settings.v1',
  mode = 'dsh.curvo.restore-tabs',
  journal = 'dsh.curvo.tabs-migration',
  cleanup = 'dsh.curvo.pending-clear',
  anchorKey = 'dsh.curvo.single-id'
const dataKeys = [
  'dsh.curvo.request.v2',
  'dsh.curvo.response.v2',
  'dsh.curvo.latest.v1',
  'dsh.api-desk.latest.v1',
]
const validId = (id) => id === 'primary' || /^[a-f0-9-]{36}$/.test(id)
export function autoTitle(url, fallback) {
  try {
    const u = new URL(url)
    const parts = u.pathname
      .split('/')
      .filter((s) => s && !/^(api|v\d+)$/i.test(s))
      .slice(-2)
    return (
      parts.map((s) => (s.length > 28 || sensitive(s) || s.includes('@') ? '…' : s)).join('/') ||
      u.hostname ||
      fallback
    )
  } catch {
    return fallback
  }
}

const splitKey = 'dsh.curvo.split.v1'
function sharedLayout(local) {
  const layout = {
    wrap: true,
    part: 40,
    savePart() {
      try {
        if (layout.part === 40) local.removeItem(splitKey)
        else local.setItem(splitKey, String(layout.part))
      } catch {
        // The splitter still works in memory when preferences cannot be written.
      }
    },
  }
  try {
    const part = Number(local.getItem(splitKey))
    if (part >= 18 && part <= 72) layout.part = part
  } catch {
    // Use the default split when local storage is unavailable.
  }
  return layout
}

export function createWorkspace({ local, transfer = vault, open = openTabStorage }) {
  let tabs = [],
    active,
    anchor = 'primary',
    db,
    restore = false,
    failed = false,
    disposed = false,
    loading = true,
    migrating = false,
    unavailable = false
  let snapshot = { loading: true },
    undo = null,
    undoTimer,
    placeholder
  const listeners = new Set(),
    shared = sharedLayout(local),
    pendingCleanup = new Set()
  const notify = () => {
    if (disposed) return
    snapshot = {
      tabs: [...tabs],
      active,
      restore,
      loading,
      failed,
      undo: !!undo,
      shared,
      available: !!db && !unavailable,
      unavailable,
      running: tabs.filter((x) => x.store.read().busy).length,
      migrating,
      locked:
        unavailable || migrating || tabs.some((x) => x.store.read().busy || x.store.read().loading),
    }
    listeners.forEach((fn) => fn())
  }
  function fail() {
    failed = true
    notify()
  }
  // A retired tab will never initialize its own store again. Keep its opaque
  // cleanup reference until the Host acknowledges deletion, even across reloads.
  async function retryClosedTabs(liveIds) {
    const jobs = []
    for (let i = 0; i < local.length; i++) {
      const key = local.key(i)
      if (key !== cleanup && !key?.startsWith(cleanup + '.')) continue
      const id = key === cleanup ? 'primary' : key.slice((cleanup + '.').length)
      if (!validId(id) || liveIds.has(id)) continue
      const ref = local.getItem(key)
      if (ref) jobs.push({ id, ref, key })
    }
    await Promise.all(
      jobs.map(async ({ id, ref, key }) => {
        try {
          await transfer('clear', ref, undefined, id)
          if (local.getItem(key) === ref) local.removeItem(key)
        } catch {
          fail()
        }
      }),
    )
  }
  function saveIndex() {
    if (restore)
      db.setIndex({
        active,
        tabs: tabs.map(({ id, title, tab, view, draftId, store }) => ({
          id,
          title,
          tab,
          view,
          ...(draftId && store.read().prefs.remember ? { draftId } : {}),
        })),
      })
  }
  function changed() {
    saveIndex()
    notify()
  }
  function storage(id) {
    const access = (op, key, val) => {
      if (key === config) return local[op](key, val)
      if (unavailable) return null
      if (key === 'dsh.curvo.pending-clear')
        return local[op](id === 'primary' ? key : key + '.' + id, val)
      if (restore) return db.forTab(id)[op](key, val)
      if (id === anchor) return local[op](key, val)
      return null
    }
    return {
      getItem: (k) => access('getItem', k),
      setItem: (k, v) => access('setItem', k, v),
      removeItem: (k) => access('removeItem', k),
    }
  }
  function make(meta = {}) {
    const id = meta.id || crypto.randomUUID(),
      adapter = storage(id)
    const store = latest(
      () => adapter,
      async (op, ref, headers) => {
        // Don't save credentials for staged tabs until their index is committed.
        if (op === 'save' && migrating) {
          await migration
          if (disposed || (!restore && id !== anchor)) return
        }
        return transfer(op, ref, headers, id)
      },
      () => !unavailable && (restore || id === anchor),
      () => {
        if (entry.draftId) {
          delete entry.draftId
          saveIndex()
        }
      },
    )
    const entry = {
      id,
      store,
      draftId: store.read().text && store.read().prefs.remember ? meta.draftId : undefined,
      title: meta.title || '',
      tab: meta.tab || 'curl',
      view: meta.view || 'pretty',
      ui: {},
      responseRevision: 0,
      cursor: {},
      unread: null,
    }
    let wasBusy = false,
      previousResult = store.read().result
    function update() {
      const state = store.read()
      if (wasBusy && !state.busy && state.result && state.result !== previousResult && !state.error) {
        entry.ui = {}
        entry.responseRevision++
        entry.view = 'pretty'
        saveIndex()
      }
      previousResult = state.result
      if (wasBusy && !state.busy && active !== id)
        entry.unread = state.error || state.result?.status >= 400 ? 'error' : 'ok'
      wasBusy = state.busy
      const form = state.form || decode(state.text)
      entry.method = form.method
      entry.url = form.url
      if (tabs.includes(entry)) notify()
    }
    store.subscribe(update)
    update()
    return entry
  }
  const current = () => tabs.find((x) => x.id === active)
  function select(id) {
    const tab = tabs.find((x) => x.id === id)
    if (!tab) return
    active = id
    tab.unread = null
    changed()
  }
  function add(source) {
    if (tabs.length >= 10) return 'rtLimit'
    let draft
    if (source) {
      const { form, text } = source.store.read(),
        f = form || decode(text)
      if (f.issue) return 'invalid'
      draft = {
        ...f,
        headers: f.headers.filter(([k]) => !sensitive(k)).map((row) => row.slice()),
        query: f.query.map((row) => copyPair(row, row.slice())),
      }
    }
    const tab = make()
    if (!source && !restore && !unavailable && !anchor) adopt(tab)
    tab.focus = true
    if (source?.title) tab.title = source.title + ' (2)'
    tabs.splice(source ? tabs.indexOf(source) + 1 : tabs.length, 0, tab)
    if (draft && source.store.read().text) tab.store.edit(encode(draft), draft)
    select(tab.id)
  }
  function forgetUndo() {
    clearTimeout(undoTimer)
    undo = null
    placeholder = null
  }
  function retire(entry) {
    entry.store.discard()
    if (restore) db.remove(entry.id)
    const job = entry.store
      .settled()
      .then(() => {
        if (entry.store.read().failed) fail()
      })
      .finally(() => pendingCleanup.delete(job))
    pendingCleanup.add(job)
  }
  function close(ids) {
    const removed = tabs.filter((x) => ids.includes(x.id))
    if (!removed.length || removed.some((x) => x.store.read().loading)) return
    forgetUndo()
    const pos = tabs.findIndex((x) => x.id === active)
    undo = {
      active,
      owner: !restore && ids.includes(anchor) ? anchor : null,
      entries: removed.map((x) => ({
        id: x.id,
        draftId: x.draftId,
        pos: tabs.indexOf(x),
        title: x.title,
        tab: x.tab,
        view: x.view,
        ui: x.ui,
        state: x.store.read(),
      })),
    }
    tabs = tabs.filter((x) => !ids.includes(x.id))
    removed.forEach(retire)
    if (!tabs.length) {
      placeholder = make()
      tabs.push(placeholder)
    }
    if (!current()) active = tabs[Math.min(pos, tabs.length - 1)].id
    current().unread = null
    // An existing memory-only tab must never inherit persistence by accident.
    if (undo.owner) anchor = null
    if (placeholder && !restore && !unavailable && !anchor) adopt(placeholder)
    undoTimer = setTimeout(() => {
      forgetUndo()
      notify()
    }, 5000)
    changed()
  }
  function adopt(entry) {
    anchor = entry.id
    try {
      local.setItem(anchorKey, anchor)
      entry.store.refreshStorage()
    } catch {
      fail()
    }
  }
  function reopen() {
    if (!undo) return
    const blank =
      placeholder &&
      tabs.includes(placeholder) &&
      !placeholder.store.read().text &&
      !placeholder.store.read().busy &&
      !placeholder.store.read().result &&
      !placeholder.title
    if (tabs.length + undo.entries.length - (blank ? 1 : 0) > 10) return 'rtLimit'
    if (blank) {
      tabs = tabs.filter((x) => x !== placeholder)
      retire(placeholder)
    }
    let selected, restoredOwner
    for (const item of undo.entries) {
      const entry = make({ title: item.title, tab: item.tab, view: item.view })
      if (item.draftId && !tabs.some((x) => x.draftId === item.draftId)) entry.draftId = item.draftId
      entry.ui = item.ui
      tabs.splice(item.pos, 0, entry)
      entry.store.restoreSnapshot(item.state)
      if (item.id === undo.owner) restoredOwner = entry
      if (!selected || item.id === undo.active) selected = entry
    }
    if (restoredOwner && !restore && !unavailable && !tabs.some((x) => x.id === anchor)) {
      adopt(restoredOwner)
    }
    forgetUndo()
    select(selected.id)
  }
  // The mode key is the commit point. Before it flips, the source is still
  // authoritative. Keep the journal until the other copy has been removed.
  let migration = Promise.resolve()
  function removeSingle() {
    for (const key of dataKeys) local.removeItem(key)
  }
  async function removeMulti() {
    db.clear()
    if (!(await db.settled())) throw Error('Tab storage cleanup failed')
  }
  function finishMigration(task) {
    migrating = true
    migration = task.catch(fail).finally(() => {
      migrating = false
      notify()
    })
  }
  function setRestore(next) {
    if (!db || next === restore) return
    failed = false
    tabs.forEach((x) => x.store.flush())
    if (next) {
      local.setItem(journal, 'enabling')
      if (anchor) {
        const dest = db.forTab(anchor)
        for (const k of dataKeys) {
          const value = local.getItem(k)
          if (value) dest.setItem(k, value)
        }
      }
      restore = true
      tabs.forEach((x) => x.store.refreshStorage())
      saveIndex()
      finishMigration(
        db.settled().then(async (ok) => {
          if (disposed) return
          try {
            if (!ok || tabs.some((x) => x.store.read().failed)) throw Error('Migration failed')
            local.setItem(mode, '1')
            removeSingle()
            local.removeItem(journal)
          } catch {
            if (local.getItem(mode) !== '1') {
              restore = false
              tabs.forEach((x) => x.store.refreshStorage())
              await removeMulti()
              local.removeItem(journal)
            }
            fail()
          }
        }),
      )
    } else {
      const src = db.forTab(active)
      const before = [...dataKeys, anchorKey].map((k) => [k, local.getItem(k)])
      function put(k, value) {
        if (value === null || value === undefined) local.removeItem(k)
        else local.setItem(k, value)
      }
      // Record outstanding deletions before unlinking the multi-tab index.
      const retired = tabs
        .filter((x) => x.id !== active)
        .flatMap(({ id }) => {
          const record = JSON.parse(db.forTab(id).getItem(dataKeys[0]) || 'null')
          return record?.ref ? [[id, record.ref]] : []
        })
      local.setItem(journal, JSON.stringify({ retired }))
      try {
        for (const k of dataKeys) put(k, src.getItem(k))
        local.setItem(anchorKey, active)
        local.setItem(mode, '0')
      } catch (error) {
        for (const [k, v] of before) put(k, v)
        local.removeItem(journal)
        throw error
      }
      anchor = active
      restore = false
      for (const [id, ref] of retired)
        local.setItem(id === 'primary' ? cleanup : cleanup + '.' + id, ref)
      tabs.forEach((x) => x.store.refreshStorage())
      finishMigration(removeMulti().then(() => local.removeItem(journal)))
    }
    notify()
  }
  function configure(k, value) {
    if (snapshot.locked) return
    try {
      if (k === 'restoreTabs') return setRestore(value)
      if (k === 'reset') {
        shared.part = 40
        shared.savePart()
      }
      if (k === 'reset' || k === 'secrets' || k === 'remember' || k === 'responses') forgetUndo()
      for (const x of tabs) {
        if (k === 'reset') x.store.reset()
        else x.store.configure(k, value)
      }
      if (k === 'reset' && !restore) setRestore(true)
      changed()
    } catch {
      migrating = false
      fail()
    }
  }
  async function clearLocal() {
    if (loading || disposed || snapshot.locked || !db) return false
    migrating = true
    failed = false
    forgetUndo()
    notify()
    try {
      // Cancel debounced edits and queue credential deletion after any pending save.
      const retired = tabs.slice()
      for (const tab of retired) tab.store.discard()
      const blank = make()
      anchor = active = blank.id
      tabs = [blank]
      db.clear(
        restore ? { active, tabs: [{ id: active, title: '', tab: 'curl', view: 'pretty' }] } : null,
      )
      notify()
      removeSingle()
      if (restore) local.removeItem(anchorKey)
      else local.setItem(anchorKey, anchor)
      await Promise.all([...pendingCleanup, ...retired.map((tab) => tab.store.settled())])
      if (retired.some((tab) => tab.store.read().failed)) fail()
      await retryClosedTabs(new Set())
      if (!(await db.settled())) fail()
      if (!failed) local.removeItem(journal)
      return !failed
    } catch {
      fail()
      return false
    } finally {
      migrating = false
      notify()
    }
  }
  const ready = (async () => {
    try {
      db = await open({ onError: fail })
    } catch {
      failed = true
    }
    if (disposed) {
      db?.dispose()
      return
    }
    try {
      const previous = local.getItem(anchorKey)
      if (validId(previous)) anchor = previous
      const index = db?.getIndex()
      const choice = local.getItem(mode)
      const multi = choice === '1'
      const phase = local.getItem(journal)
      if (
        multi &&
        (!index?.tabs.length || index.tabs.length > 10 || !index.tabs.every((x) => validId(x.id)))
      ) {
        // Fail closed rather than creating a competing localStorage history.
        unavailable = true
        failed = true
      } else if (multi) {
        if (phase) {
          removeSingle()
          local.removeItem(journal)
        }
        restore = true
        active = index.active
        tabs = index.tabs.map(make)
      } else if (db && (phase || index)) {
        // Includes abandoned pre-journal upgrades with an index but no commit flag.
        if (phase?.startsWith('{')) {
          for (const [id, ref] of JSON.parse(phase).retired) {
            if (validId(id) && id !== anchor)
              local.setItem(id === 'primary' ? cleanup : cleanup + '.' + id, ref)
          }
        }
        await removeMulti()
        local.removeItem(journal)
      }
      if (disposed) return
      // Older explicit opt-outs left a single-tab owner but no mode flag.
      // Copy the original records before hydration so credential references survive.
      if (db && choice == null && !previous && !phase && !index) {
        try {
          local.setItem(journal, 'enabling')
          const dest = db.forTab(anchor)
          for (const k of dataKeys) {
            const value = local.getItem(k)
            if (value) dest.setItem(k, value)
          }
          db.setIndex({ active: anchor, tabs: [{ id: anchor, title: '', tab: 'curl', view: 'pretty' }] })
          if (!(await db.settled()) || disposed) throw Error('Unable to initialize tabs')
          local.setItem(mode, '1')
          restore = true
          removeSingle()
          local.removeItem(journal)
        } catch {
          failed = true
          if (!restore && !disposed) {
            await removeMulti()
            local.removeItem(journal)
          }
        }
      }
      if (disposed) return
      if (!unavailable) await retryClosedTabs(new Set(tabs.length ? tabs.map((x) => x.id) : [anchor]))
    } catch {
      failed = true
      unavailable = true
    }
    if (disposed) return
    if (!tabs.length) {
      active = anchor
      tabs = [make({ id: anchor })]
    }
    loading = false
    notify()
  })()
  return {
    ready,
    read: () => snapshot,
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    select,
    add,
    openDraft(draftId, draft) {
      if (disposed || loading || migrating) return 'draftWait'
      const existing = tabs.find((x) => x.draftId === draftId)
      if (existing) return select(existing.id)
      if (tabs.length >= 10) return 'rtLimit'
      const tab = make({ title: draft.title })
      tab.draftId = draftId
      tab.store.edit(draft.text)
      tabs.push(tab)
      select(tab.id)
    },
    close,
    reopen,
    clearLocal,
    configure,
    rename(id, title) {
      const x = tabs.find((x) => x.id === id)
      if (x) {
        x.title = title.trim().slice(0, 80)
        changed()
      }
    },
    move(id, target) {
      const i = tabs.findIndex((x) => x.id === id),
        j = tabs.findIndex((x) => x.id === target)
      if (i >= 0 && j >= 0 && i !== j) {
        tabs.splice(j, 0, ...tabs.splice(i, 1))
        changed()
      }
    },
    view(entry, field, value) {
      if (tabs.includes(entry) && entry[field] !== value) {
        entry[field] = value
        changed()
      }
    },
    current,
    canPersist: (entry) => !unavailable && (restore || entry.id === anchor),
    start(entry) {
      if (!tabs.includes(entry) || snapshot.running >= 5) return null
      return entry.store.start()
    },
    flush() {
      tabs.forEach((x) => x.store.flush())
    },
    async settled() {
      await migration
      await Promise.all([...tabs.map((x) => x.store.settled()), ...pendingCleanup])
      await db?.settled()
    },
    dispose() {
      disposed = true
      forgetUndo()
      listeners.clear()
      tabs.forEach((x) => x.store.dispose())
      db?.dispose()
    },
  }
}
