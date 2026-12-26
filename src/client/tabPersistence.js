// The editor needs a synchronous storage interface. Hydrate once, then mirror
// changes to individual IndexedDB records so tab switches never rewrite bodies.
const DATABASE = 'dsh.curvo.tabs.v1'
const STORE = 'records'
const INDEX = 'index'

function copyIndex(index) {
  if (!index || !Array.isArray(index.tabs) || !index.tabs.length) return null
  const ids = new Set()
  const tabs = index.tabs.map(({ id, title, tab, view, draftId }) => {
    if (typeof id !== 'string' || !id || ids.has(id)) throw Error('Invalid Curvo tab ID')
    ids.add(id)
    // Never serialize a workspace object or its runtime-only editor state.
    return {
      id,
      title,
      tab,
      view,
      ...(typeof draftId === 'string' && /^[a-f0-9]{64}$/.test(draftId) ? { draftId } : {}),
    }
  })
  return { tabs, active: ids.has(index.active) ? index.active : tabs[0].id }
}

function openDatabase(factory) {
  return new Promise((resolve, reject) => {
    const request = factory.open(DATABASE, 1)
    let blocked = false
    request.onupgradeneeded = () => request.result.createObjectStore(STORE)
    request.onsuccess = () => {
      if (blocked) request.result.close()
      else resolve(request.result)
    }
    request.onerror = () => reject(request.error)
    request.onblocked = () => {
      blocked = true
      reject(Error('Curvo tab storage upgrade blocked'))
    }
  })
}

// Requests are enqueued synchronously in the same store. IndexedDB serializes
// overlapping readwrite transactions, even when remove/clear follows an edit.
function transaction(db, mode, run) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode)
    let request
    tx.oncomplete = () => resolve(request?.result)
    tx.onabort = () => reject(tx.error || Error('Curvo tab storage aborted'))
    try {
      request = run(tx.objectStore(STORE))
    } catch (error) {
      tx.abort()
      reject(error)
    }
  })
}

export async function openTabStorage({
  onError,
  factory = globalThis.indexedDB,
  keyRange = globalThis.IDBKeyRange,
} = {}) {
  if (!factory || !keyRange) throw Error('IndexedDB unavailable')
  const db = await openDatabase(factory)
  const rows = new Map()
  const dirtyKeys = new WeakMap()
  const pending = new Set()
  let index = null,
    disposed = false,
    failed = false
  function values(id) {
    if (!rows.has(id)) rows.set(id, new Map())
    return rows.get(id)
  }
  try {
    for (const record of await transaction(db, 'readonly', (store) => store.getAll())) {
      if (record.index) index = copyIndex(record.index)
      else if (
        typeof record.id === 'string' &&
        typeof record.key === 'string' &&
        typeof record.value === 'string'
      ) {
        values(record.id).set(record.key, record.value)
      }
    }
  } catch (error) {
    db.close()
    throw error
  }
  db.onversionchange = () => db.close()
  function write(run, invalidate) {
    if (disposed) return
    const job = transaction(db, 'readwrite', run)
      .catch((error) => {
        failed = true
        invalidate?.()
        if (!disposed) onError?.(error)
      })
      .finally(() => pending.delete(job))
    pending.add(job)
  }
  async function settled() {
    while (pending.size) await Promise.all([...pending])
    const ok = !failed
    failed = false
    return ok
  }
  function writeIndex(store, next) {
    if (next) store.put({ index: next }, INDEX)
    else store.delete(INDEX)
  }
  return {
    getIndex: () => copyIndex(index),
    setIndex(next) {
      if (disposed) return
      const snapshot = copyIndex(next)
      index = snapshot
      write((store) => writeIndex(store, snapshot))
    },
    forTab(id) {
      if (typeof id !== 'string' || !id) throw Error('Invalid Curvo tab ID')
      const data = values(id)
      if (!dirtyKeys.has(data)) dirtyKeys.set(data, new Set())
      const dirty = dirtyKeys.get(data)
      const live = () => !disposed && rows.get(id) === data
      return {
        getItem: (key) => (live() ? (data.get(key) ?? null) : null),
        setItem(key, value) {
          if (!live()) return
          value = String(value)
          if (data.get(key) === value && !dirty.has(key)) return
          data.set(key, value)
          dirty.delete(key)
          write(
            (store) => store.put({ id, key, value }, [id, key]),
            () => dirty.add(key),
          )
        },
        removeItem(key) {
          if (!live() || (!data.delete(key) && !dirty.has(key))) return
          dirty.delete(key)
          write(
            (store) => store.delete([id, key]),
            () => dirty.add(key),
          )
        },
      }
    },
    remove(id) {
      if (disposed) return
      rows.get(id)?.clear()
      rows.delete(id)
      const pos = index?.tabs.findIndex((tab) => tab.id === id) ?? -1
      if (pos >= 0) {
        const tabs = index.tabs.filter((tab) => tab.id !== id)
        const active = index.active === id ? (tabs[pos] ?? tabs[pos - 1])?.id : index.active
        index = tabs.length ? { active, tabs } : null
      }
      const snapshot = index
      write((store) => {
        // All keys use strings as their second component, before arrays in IDB order.
        store.delete(keyRange.bound([id], [id, []], false, true))
        if (pos >= 0) writeIndex(store, snapshot)
      })
    },
    clear(next = null) {
      if (disposed) return
      const snapshot = copyIndex(next)
      for (const data of rows.values()) data.clear()
      rows.clear()
      index = snapshot
      write((store) => {
        store.clear()
        if (snapshot) writeIndex(store, snapshot)
      })
    },
    settled,
    dispose() {
      if (!disposed) {
        disposed = true
        for (const data of rows.values()) data.clear()
        rows.clear()
        db.close()
      }
      return settled()
    },
  }
}
