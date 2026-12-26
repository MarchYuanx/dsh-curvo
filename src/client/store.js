import {
  decode,
  encode,
  enabled,
  sensitive,
  inactiveRows,
  restoreRows,
  isType,
  types,
  typedHeaders,
  withParams,
  copyPair,
} from './request.js'
import { exportStem } from './download.js'
import { format } from './json.js'
import { isManaged } from '../shared/curl.js'
import { placeholder } from '../shared/draft.js'
import { DEFAULT_TIMEOUT, timeoutSeconds, validTimeout } from '../shared/timeout.js'
async function vault(action, ref, headers, tabId = 'primary') {
  const r = await fetch('/curvo/send', {
    method: 'POST',
    headers: { 'X-Curvo': 'send', 'X-Curvo-Operation': 'vault' },
    body: JSON.stringify({ action, ref, headers, tabId }),
    signal: AbortSignal.timeout(8000),
  })
  if (!r.ok) throw Error('storage')
  return r.json()
}
function latest(storage, transfer = vault, canPersist = () => true, onClear = () => {}) {
  const key = 'dsh.curvo.request.v2',
    responseKey = 'dsh.curvo.response.v2',
    previous = 'dsh.curvo.latest.v1',
    legacy = 'dsh.api-desk.latest.v1',
    config = 'dsh.curvo.settings.v1',
    listeners = new Set()
  let scheduled = null,
    delay,
    storedResult = null
  const defaults = {
    timeout: DEFAULT_TIMEOUT,
    remember: true,
    responses: true,
    secrets: false,
    mask: false,
    maskCurl: false,
  }
  let prefs = { ...defaults },
    ref = null,
    queue = Promise.resolve(),
    pending = null,
    alive = true
  let state = { text: '', result: null, error: '', busy: false, failed: false, prefs }
  function emit() {
    if (alive) listeners.forEach((fn) => fn())
  }
  const cleanup = 'dsh.curvo.pending-clear'
  function sync(action, token, headers) {
    if (action === 'clear') storage().setItem(cleanup, token)
    queue = queue
      .then(async () => {
        await transfer(action, token, headers)
        if (action === 'clear' && storage().getItem(cleanup) === token) storage().removeItem(cleanup)
      })
      .catch(() => {
        state = { ...state, failed: true }
        emit()
      })
  }
  function persistResponse() {
    const db = storage(),
      result = canPersist() && prefs.responses ? state.result : null
    if (!result) {
      db.removeItem(responseKey)
      storedResult = null
      return
    }
    if (result === storedResult) return
    const output = {
      status: result.status,
      reason: result.reason,
      ms: result.ms,
      bytes: result.bytes,
      truncated: result.truncated,
      raw: result.raw,
      headers: result.headers
        .split('\n')
        .filter((line) => !sensitive(line.split(':', 1)[0]))
        .join('\n'),
    }
    if (prefs.remember && result.request?.url) output.exportStem = exportStem(result.request.url)
    else if (prefs.remember && result.exportStem) output.exportStem = result.exportStem
    db.setItem(responseKey, JSON.stringify(output))
    storedResult = result
  }
  function persistRequest(draft, clear = false) {
    const db = storage()
    const { text, form } = draft
    const parsed = decode(text),
      f = form || parsed
    const keep = canPersist() && prefs.remember && !clear
    if (keep && (!text.trim() || parsed.issue)) {
      if (!prefs.secrets && ref) {
        sync('clear', ref)
        ref = null
        const saved = JSON.parse(db.getItem(key) || 'null')
        if (saved) db.setItem(key, JSON.stringify({ ...saved, ref: null, excluded: true }))
      }
      return
    }
    // Keep the literal marker, never an actual header value, in ordinary draft storage.
    const privateRow = ([key, value]) => sensitive(key) && value !== placeholder
    const hidden = keep ? f.headers.filter((row) => enabled(row) && privateRow(row)) : []
    const clean =
      keep && hidden.length
        ? encode({ ...f, headers: f.headers.filter((row) => !privateRow(row)) })
        : keep
          ? text
          : ''
    const nextRef = hidden.length && prefs.secrets ? ref || crypto.randomUUID() : null
    const record = { text: clean, ref: nextRef, excluded: !!hidden.length && !nextRef }
    if (nextRef)
      record.secretPositions = f.headers
        .filter((row) => enabled(row) || !privateRow(row))
        .flatMap((row, i) => (privateRow(row) ? [i] : []))
    if (keep) {
      record.offQuery = inactiveRows(f.query)
      record.offHeaders = inactiveRows(f.headers.filter((row) => !privateRow(row)))
    }
    state.excluded = record.excluded
    if (ref && !nextRef) sync('clear', ref)
    else if (db.getItem(cleanup)) sync('clear', db.getItem(cleanup))
    if (clean) db.setItem(key, JSON.stringify(record))
    else db.removeItem(key)
    ref = nextRef
    if (ref) sync('save', ref, hidden)
  }
  function cancelWrite() {
    clearTimeout(delay)
    scheduled = null
  }
  function flush() {
    if (!scheduled) return
    const draft = scheduled
    cancelWrite()
    state = { ...state, saving: false }
    try {
      persistRequest(draft)
    } catch {
      state.failed = true
    }
    emit()
  }
  function persist(clear = false) {
    cancelWrite()
    state.saving = false
    state.memory = !prefs.remember || !state.text.trim() || !!decode(state.text).issue
    persistRequest(state, clear)
    persistResponse()
    storage().removeItem(previous)
    storage().removeItem(legacy)
  }
  try {
    const retry = storage().getItem(cleanup)
    if (retry) sync('clear', retry)
    const stored = JSON.parse(storage().getItem(config) || '{}')
    for (const k of Object.keys(defaults)) if (typeof stored?.[k] === 'boolean') prefs[k] = stored[k]
    prefs.timeout = timeoutSeconds(stored?.timeout)
    if (stored?.temp === true)
      Object.assign(prefs, { remember: false, responses: false, secrets: false })
    const old = storage().getItem(previous) || storage().getItem(legacy)
    const item = JSON.parse(storage().getItem(key) || old || 'null')
    const output = JSON.parse(storage().getItem(responseKey) || 'null') || item?.result
    if (prefs.responses && typeof output?.raw === 'string' && typeof output.headers === 'string') {
      state.result = output
      // Draft and response restore independently. Never imply a restored HTTP
      // status belongs to the current draft or persist extra request metadata.
      state.previousResponse = true
      if (!old) storedResult = output
    }
    if (item && typeof item.text === 'string') {
      if (prefs.remember) state.text = item.text
      ref = item.ref || null
      state.excluded = item.excluded
      if (state.text && (item.offHeaders?.length || item.offQuery?.length)) {
        const draft = decode(state.text)
        if (!draft.issue) {
          restoreRows(draft.query, item.offQuery)
          if (item.offHeaders?.some(([, k]) => isType([k])))
            draft.headers = draft.headers.filter(enabled)
          restoreRows(draft.headers, item.offHeaders)
          state.form = draft
        }
      }
      if (ref && prefs.secrets && state.text) {
        if (old) {
          const { result: ignored, ...request } = item
          storage().setItem(key, JSON.stringify(request))
          persistResponse()
          storage().removeItem(previous)
          storage().removeItem(legacy)
        }
        state.loading = true
        queue = queue
          .then(() => transfer('load', ref))
          .then(({ headers }) => {
            if (!alive) return
            const f = state.form || decode(state.text)
            if (f.issue) throw Error('invalid')
            headers.forEach((row, i) => {
              const pos = item.secretPositions?.[i]
              if (Number.isInteger(pos) && pos >= 0) f.headers.splice(pos, 0, row)
              else f.headers.push(row)
            })
            state = { ...state, form: f, text: encode(f) }
          })
          .catch(() => {
            state = { ...state, failed: true }
          })
          .finally(() => {
            state = { ...state, loading: false }
            emit()
          })
      } else if (old || ref || stored?.temp) persist()
    }
    if (stored?.temp !== undefined) storage().setItem(config, JSON.stringify(prefs))
  } catch {
    state.failed = true
  }
  function save(text, result = null, error = '', busy = false, form = state.form, clear = false) {
    const previousResponse =
      !!result && result === state.result && (state.previousResponse || !!error || busy)
    state = { text, result, previousResponse, error, busy, failed: false, form, prefs }
    try {
      persist(clear)
    } catch {
      state.failed = true
    }
    emit()
  }
  function edit(text, form) {
    if (pending) return
    const valid = prefs.remember && !!text.trim() && !decode(text).issue
    state = {
      ...state,
      previousResponse: !!state.result,
      text,
      form: form || null,
      memory: !valid,
      saving: valid,
    }
    if (valid) {
      cancelWrite()
      scheduled = { text, form }
      delay = setTimeout(flush, 350)
    } else if (scheduled) flush()
    emit()
  }
  function updateDraft(next) {
    edit(encode(next), next)
  }
  return {
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    read: () => state,
    restoreSnapshot(snapshot) {
      if (pending) return
      state = {
        ...state,
        result: snapshot.result,
        previousResponse: snapshot.previousResponse || snapshot.busy,
      }
      save(snapshot.text, snapshot.result, snapshot.error, false, snapshot.form || null)
    },
    refreshStorage() {
      storedResult = null
      save(state.text, state.result, state.error, state.busy)
    },
    discard() {
      pending?.abort()
      pending = null
      save('', null, '', false, null, true)
      alive = false
      listeners.clear()
    },
    flush,
    settled: () => {
      flush()
      return queue
    },
    reset() {
      if (state.loading || pending) return
      prefs = { ...defaults }
      state = { ...state, prefs, failed: false }
      try {
        persist()
        storage().removeItem(config)
      } catch {
        state.failed = true
      }
      emit()
    },
    configure(k, value) {
      if (state.loading || pending || !Object.hasOwn(defaults, k)) return
      if (k === 'timeout' && !validTimeout(value)) return
      prefs = { ...prefs, [k]: value }
      if (!prefs.remember) {
        prefs.secrets = false
        storedResult = null
      }
      state = { ...state, prefs, failed: false }
      try {
        if (k !== 'timeout') persist()
        storage().setItem(config, JSON.stringify(prefs))
      } catch {
        state.failed = true
      }
      emit()
    },
    edit,
    clear() {
      if (pending) return
      onClear()
      save('', null, '', false, null, true)
    },
    toggleRows(form, name, on, index) {
      const rows = form[name].map((row, i) => {
        if (index !== undefined && i !== index) return row
        if (name === 'headers' && isManaged(row[0])) return row
        if (!on) return copyPair(row, [row[0], row[1], false])
        if (name === 'headers' && isType(row) && !row[1].trim()) return [row[0], types.formData]
        return copyPair(row, row.slice(0, 2))
      })
      updateDraft(
        name === 'query'
          ? { ...form, query: rows, url: withParams(form.url, rows) }
          : { ...form, headers: rows },
      )
    },
    setType(form, type) {
      updateDraft({ ...form, headers: typedHeaders(form.headers, type) })
    },
    formatBody(form) {
      if (pending) return
      const body = format(form.body)
      if (!body || body === form.body) return
      updateDraft({ ...form, body })
    },
    start() {
      if (pending || !state.text.trim()) return
      pending = new AbortController()
      save(state.text, state.result, '', true)
      return pending
    },
    finish(ac, result, error) {
      if (ac !== pending) return
      pending = null
      save(state.text, result ?? state.result, error)
    },
    cancel() {
      pending?.abort()
    },
    dispose() {
      alive = false
      flush()
      pending?.abort()
      pending = null
      listeners.clear()
    },
  }
}

export { latest, vault }
