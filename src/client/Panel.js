import { createElement as h, useState, useEffect, useRef, useMemo, useSyncExternalStore } from 'react'
import { action, glyphs, Icon } from './controls.js'
import { pairs, restoreRows, inactiveRows, decode, encode, enabled, sensitive } from './request.js'
import { format } from './json.js'
import { downloadText, exportName, exportSpec, exportStem, byteSize } from './download.js'
import { Picker } from './Picker.js'
import { Split } from './Split.js'
import { Settings } from './Settings.js'
import { RequestPanel } from './RequestPanel.js'
import { ResponsePanel } from './ResponsePanel.js'
import { ShareDialog } from './ShareDialog.js'
import { snapshotQuote, responseSource } from './share.js'
import { missingCredential } from '../shared/draft.js'
import { RequestTabs } from './RequestTabs.js'
import { autoTitle } from './workspace.js'
import { samples } from './samples.js'
import mainCss from './main.css'
import tabsCss from './tabs.css'
import verbs from './verbs.css'
const css = mainCss + '\n' + tabsCss + '\n' + verbs
function Panel(props) {
  const { workspace, t } = props
  const snapshot = useSyncExternalStore(workspace.subscribe, workspace.read)
  if (snapshot.loading) return h('div', { role: 'status' }, t('loading'))
  return h(Workbench, { ...props, snapshot, entry: workspace.current() })
}
function Workbench({ useTheme, useSessions, t, workspace, snapshot, entry, ctx }) {
  const [preview, setPreview] = useState(null)
  const sessions = useSessions((s) => s.byId)
  function share(data) {
    const target = ctx.uiSession?.adapter?.current?.getSnapshot()
    if (!target?.key || !target.props?.inputActions) return notify('shareUnavailable', '', true)
    const snapshot = snapshotQuote(data, result?.quoteSource)
    if (snapshot.error) return notify(snapshot.error, '', true)
    setPreview({ target, name: sessions[target.key]?.displayTitle || target.key, snapshot })
  }
  const { store } = entry
  const scheme = useTheme((snapshot) => snapshot.active.colorScheme)
  useSyncExternalStore(
    (fn) => ctx.locale.subscribe(fn),
    () => ctx.locale.getSnapshot(),
  )
  const { text, form, result, previousResponse, error, busy, failed, prefs, loading, excluded } =
    useSyncExternalStore(store.subscribe, store.read)
  const warning = snapshot.unavailable
    ? 'tabMemoryOnly'
    : snapshot.failed
      ? 'tabStorageFail'
      : failed
        ? 'failed'
        : excluded && workspace.canPersist(entry)
          ? 'redacted'
          : null
  const limits = t('limits').replace('%s', String(prefs.timeout))
  useEffect(() => () => store.flush(), [store])
  const [settings, setSettings] = useState(false),
    [revealedId, setRevealedId] = useState(null)
  const reveal = revealedId === entry.id
  const setReveal = (show) => setRevealedId(show ? entry.id : null)
  const [full, maximize] = useState(false)
  const f = useMemo(() => form || decode(text), [form, text])
  const masked = prefs.mask && !reveal,
    privateCurl =
      !!text &&
      (f.headers.some(([k]) => sensitive(k)) ||
        (!!f.issue && /(cookie|authorization|token|api[-_]?key|secret|password|(?:^|\s)-b)/i.test(text)))
  const { tab, view } = entry
  const setTab = (value) => workspace.view(entry, 'tab', value)
  const setView = (value) => workspace.view(entry, 'view', value)
  const [wrap, setWrap] = useState(snapshot.shared.wrap),
    [note, setNote] = useState('')
  useEffect(() => {
    snapshot.shared.wrap = wrap
  }, [wrap])
  const [confirmIds, askClose] = useState(null)
  const addressRef = useRef(null)
  useEffect(() => {
    if (entry.focus && addressRef.current) {
      addressRef.current.focus()
      entry.focus = false
    }
  }, [entry, settings, loading])
  const pretty = useMemo(() => (result && !result.truncated ? format(result.raw) : null), [result])
  const bodyPretty = useMemo(() => format(f.body), [f.body])
  const active = view === 'pretty' && !pretty ? 'raw' : view,
    content = active === 'pretty' ? pretty : result?.[active]
  const spec = useMemo(() => exportSpec(result, active), [result, active])
  const [toast, setToast] = useState(null)
  const timer = useRef(),
    sequence = useRef(0)
  useEffect(
    () => () => {
      sequence.current++
      clearTimeout(timer.current)
    },
    [],
  )
  function notify(key, detail = '', failed = false) {
    clearTimeout(timer.current)
    setToast({ key, detail, failed })
    timer.current = setTimeout(() => setToast(null), detail || failed ? 3500 : 2200)
  }
  const feedback =
    toast &&
    h(
      'div',
      { className: 'curvo-toast', role: toast.failed ? 'alert' : 'status', 'aria-atomic': true },
      h(
        'svg',
        {
          className: toast.failed ? 'bad' : 'good',
          width: 15,
          height: 15,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 2.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
        },
        h('path', { d: toast.failed ? 'M12 5v9m0 5v.1' : glyphs.started }),
      ),
      h('div', null, t(toast.key), toast.detail && h('small', null, toast.detail)),
    )
  const space = h('span', { className: 'space' })
  const button = action.bind(null, t)
  const warn = (key) => setNote(key)
  function edit(s, next) {
    store.edit(s, next)
    warn('')
  }
  function clearAll() {
    entry.ui = {}
    entry.cursor = {}
    store.clear()
    workspace.rename(entry.id, '')
    maximize(false)
    setTab('curl')
    setReveal(false)
    setView('pretty')
    warn('')
    setToast(null)
  }
  function change(delta) {
    const next = { ...f, ...delta }
    edit(encode(next), next)
  }
  function importCurl(s) {
    edit(s)
    setTab('curl')
    if (!s || !text) setReveal(false)
  }
  async function run() {
    if (busy || confirmIds || snapshot.migrating) return
    if (f.issue) {
      setTab('curl')
      return warn(f.issue)
    }
    if (!f.url) return warn('urlError')
    if (f.headers.some(missingCredential)) {
      maximize(false)
      setTab('requestHeaders')
      return warn('missingCredential')
    }
    if (f.headers.filter(enabled).some(([k, v]) => !k.trim() && v)) {
      setTab('requestHeaders')
      return warn('missing')
    }
    if ((f.body || f.explicit) && ['GET', 'HEAD'].includes(f.method)) {
      setTab('requestBody')
      return warn('method')
    }
    const ac = workspace.start(entry)
    if (!ac) return notify('concurrentLimit', '', true)
    const quoteSource = responseSource(f.method, f.url, entry.title)
    warn('')
    try {
      const r = await fetch('/curvo/send', {
        method: 'POST',
        headers: { 'X-Curvo': 'send', 'X-Curvo-Timeout': String(prefs.timeout) },
        body: text,
        signal: ac.signal,
      })
      const data = await r.json()
      if (ac.signal.aborted) return store.finish(ac, null, t('stopped'))
      if (!r.ok || data.error)
        store.finish(
          ac,
          null,
          t(data.error || 'network').replace('%s', String(prefs.timeout)) + ' ' + (data.code || ''),
        )
      else store.finish(ac, { ...data, exportStem: exportStem(f.url), quoteSource })
    } catch {
      store.finish(ac, null, t(ac.signal.aborted ? 'stopped' : 'network'))
    }
  }
  async function copy(value, key) {
    const id = ++sequence.current
    try {
      await navigator.clipboard.writeText(value)
      if (id !== sequence.current || workspace.current() !== entry) return false
      if (key) notify(key)
      return true
    } catch {
      if (id === sequence.current && workspace.current() === entry) notify('manual', '', true)
      return false
    }
  }
  function download(e) {
    if (!content || spec.blocked) return
    sequence.current++
    try {
      const filename = exportName(result.request?.url, active, spec.ext, new Date(), result.exportStem)
      const bytes = downloadText(e.currentTarget.ownerDocument, content, filename)
      notify('started', `${filename} · ${byteSize(bytes)}`)
    } catch {
      notify('downloadError', '', true)
    }
  }
  const titles = new Set()
  const tabs = snapshot.tabs.map((x) => {
    const base = x.title || autoTitle(x.url, t('rtNew'))
    let title = base,
      n = 2
    while (titles.has(title)) title = `${base} (${n++})`
    titles.add(title)
    return { id: x.id, title, method: x.method, busy: x.store.read().busy, unread: x.unread }
  })
  function tabsAction(action, id, value) {
    if (snapshot.migrating) return
    const target = snapshot.tabs.find((x) => x.id === id)
    if (!target) return
    setReveal(false)
    warn('')
    setToast(null)
    askClose(null)
    if (action === 'select') return workspace.select(id)
    if (action === 'move') return workspace.move(id, value)
    if (action === 'rename') return workspace.rename(id, value)
    if (action === 'copy') return copy(target.store.read().text, 'copiedCurl')
    if (action === 'new' || action === 'duplicate') {
      maximize(false)
      const duplicate = action === 'duplicate'
      const error = workspace.add(duplicate ? target : null)
      if (error) return notify(error, '', true)
      const omitted =
        duplicate &&
        (target.store.read().form || decode(target.store.read().text)).headers.some(([k]) =>
          sensitive(k),
        )
      if (
        !snapshot.shared.tempHintShown &&
        !snapshot.unavailable &&
        !workspace.canPersist(workspace.current())
      ) {
        snapshot.shared.tempHintShown = true
        notify(omitted ? 'copyOmitted' : 'temporaryTab', t('temporaryHint'))
      } else if (omitted) notify('copyOmitted')
      return
    }
    if (!['close', 'others', 'right'].includes(action)) return
    const items =
      action === 'close'
        ? [target]
        : action === 'others'
          ? snapshot.tabs.filter((x) => x !== target)
          : snapshot.tabs.slice(snapshot.tabs.indexOf(target) + 1)
    const ids = items.map((x) => x.id)
    if (action !== 'close' || items.some((x) => x.store.read().busy))
      askClose({ ids, reason: action === 'close' ? 'closePending' : 'closeMany' })
    else workspace.close(ids)
  }
  if (loading) return h('div', { role: 'status' }, t('loading'))
  if (settings)
    return h(Settings, {
      t,
      store: {
        configure: workspace.configure,
        clearLocal: () => {
          askClose(null)
          maximize(false)
          setToast(null)
          sequence.current++
          return workspace.clearLocal()
        },
        reset: () => workspace.configure('reset'),
        settled: workspace.settled,
        read: () => ({
          prefs: store.read().prefs,
          failed: workspace.read().failed || workspace.read().tabs.some((x) => x.store.read().failed),
        }),
      },
      prefs: { ...prefs, restoreTabs: snapshot.restore },
      available: snapshot.available,
      failed: failed || snapshot.failed,
      busy: snapshot.locked,
      note,
      scheme,
      button,
      space,
      warn,
      setSettings,
      setReveal,
    })
  const sample = samples.get
  const address = h(
    'div',
    { className: 'address' },
    h(Picker, {
      t,
      value: f.method,
      disabled: busy || !!f.issue,
      onChange: (method) => change({ method }),
    }),
    h('input', {
      ref: addressRef,
      key: entry.id,
      value: f.url,
      readOnly: busy || !!f.issue,
      placeholder: t('shown'),
      spellCheck: false,
      'aria-invalid': note === 'urlError' || note === 'url' || error === t('url') + ' ',
      'aria-label': t('urlLabel'),
      onPaste: (e) => {
        const s = e.clipboardData.getData('text')
        if (!busy && /^\s*curl\s/.test(s)) {
          e.preventDefault()
          setReveal(false)
          importCurl(s)
        }
      },
      onChange: (e) => {
        const url = e.target.value,
          query = pairs(url)
        restoreRows(query, inactiveRows(f.query))
        change({ url, query })
      },
      onKeyDown: (e) => {
        if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
          e.stopPropagation()
          e.preventDefault()
          if (!e.repeat) run()
        }
      },
    }),
  )
  return h(
    'div',
    { className: 'apd', 'data-scheme': scheme },
    h('style', null, css),
    preview && h(ShareDialog, { t, ctx, preview, close: () => setPreview(null) }),
    h(
      'article',
      {
        onKeyDown: (e) => {
          if (confirmIds) {
            if (e.key === 'Escape') askClose(null)
            return
          }
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !e.nativeEvent.isComposing) {
            e.preventDefault()
            if (!e.repeat) run()
          }
        },
      },
      h(
        'header',
        null,
        h(Icon, {}),
        h('h1', null, t('title')),
        h('small', { className: 'slogan', lang: 'en', title: t('tagline') }, t('slogan')),
        space,
        warning &&
          h(
            'small',
            { role: 'status', className: warning === 'redacted' ? 'warn' : 'bad', title: t(warning) },
            t(warning),
          ),
        !text && button('sample', () => importCurl(sample), { className: 'sample-button' }),
        button('clear', clearAll, { disabled: busy }),
        button('settings', () => {
          warn('')
          setReveal(false)
          setSettings(true)
        }),
      ),
      h(RequestTabs, { t, tabs, active: entry.id, onAction: tabsAction }),
      h(
        'div',
        { className: 'bar' },
        address,
        button(busy ? 'cancel' : 'send', busy ? store.cancel : run, {
          className: 'primary',
          disabled: !busy && (!text.trim() || !!confirmIds || snapshot.migrating),
          title: limits,
        }),
      ),
      h(
        Split,
        { t, full, shared: snapshot.shared },
        h(RequestPanel, {
          key: entry.id,
          cursor: entry.cursor,
          t,
          f,
          tab,
          setTab,
          setReveal,
          prefs,
          privateCurl,
          reveal,
          masked,
          text,
          busy,
          sample,
          note,
          importCurl,
          change,
          store,
          button,
          bodyPretty,
          space,
          copy,
        }),
        h(ResponsePanel, {
          share,
          key: `response-${entry.id}-${entry.responseRevision}`,
          ui: entry.ui,
          previousResponse,
          t,
          result,
          error,
          busy,
          full,
          maximize,
          button,
          space,
          pretty,
          active,
          warn,
          setView,
          wrap,
          setWrap,
          toast,
          download,
          content,
          spec,
          copy,
          feedback,
        }),
      ),
      h(
        'footer',
        null,
        note && h('b', { role: 'status', className: 'bad' }, t(note)),
        confirmIds
          ? h(
              'span',
              { className: 'tab-notice', role: 'alert' },
              t(confirmIds.reason),
              button('rtClose', () => {
                workspace.close(confirmIds.ids)
                askClose(null)
              }),
              button('cancel', () => askClose(null)),
            )
          : snapshot.undo
            ? h(
                'span',
                { className: 'tab-notice', role: 'status' },
                t('closedTabs'),
                button('undoClose', () => {
                  setReveal(false)
                  const error = workspace.reopen()
                  if (error) notify(error, '', true)
                }),
              )
            : null,
        space,
        h('span', null, limits),
      ),
    ),
  )
}

export { Panel }
