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
import css from './main.css'
function Panel({ useTheme, t, store, ctx }) {
  const scheme = useTheme((snapshot) => snapshot.active.colorScheme)
  useSyncExternalStore(
    (fn) => ctx.locale.subscribe(fn),
    () => ctx.locale.getSnapshot(),
  )
  const { text, form, result, error, busy, failed, prefs, loading, memory, excluded, saving } =
    useSyncExternalStore(store.subscribe, store.read)
  const limits = t('limits').replace('%s', String(prefs.timeout))
  useEffect(() => () => store.flush(), [])
  const [settings, setSettings] = useState(false),
    [reveal, setReveal] = useState(false)
  const [full, maximize] = useState(false)
  const f = useMemo(() => form || decode(text), [form, text])
  const masked = prefs.mask && !reveal,
    privateCurl =
      !!text &&
      (f.headers.some(([k]) => sensitive(k)) ||
        (!!f.issue && /(cookie|authorization|token|api[-_]?key|secret|password|(?:^|\s)-b)/i.test(text)))
  const [tab, setTab] = useState('curl'),
    [view, setView] = useState('pretty'),
    [wrap, setWrap] = useState(true),
    [note, setNote] = useState('')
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
    store.clear()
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
    if (busy) return
    if (f.issue) {
      setTab('curl')
      return warn(f.issue)
    }
    if (!f.url) return warn('urlError')
    if (f.headers.filter(enabled).some(([k, v]) => !k.trim() && v)) {
      setTab('requestHeaders')
      return warn('missing')
    }
    if ((f.body || f.explicit) && ['GET', 'HEAD'].includes(f.method)) {
      setTab('requestBody')
      return warn('method')
    }
    const ac = store.start()
    if (!ac) return
    warn('')
    setView('pretty')
    try {
      const r = await fetch('/curvo/send', {
        method: 'POST',
        headers: { 'X-Curvo': 'send', 'X-Curvo-Timeout': String(prefs.timeout) },
        body: text,
        signal: ac.signal,
      })
      const data = await r.json()
      if (!r.ok || data.error)
        store.finish(
          ac,
          null,
          t(data.error || 'network').replace('%s', String(prefs.timeout)) + ' ' + (data.code || ''),
        )
      else store.finish(ac, { ...data, exportStem: exportStem(f.url) })
    } catch {
      store.finish(ac, null, t(ac.signal.aborted ? 'stopped' : 'network'))
    }
  }
  async function copy(value, key) {
    const id = ++sequence.current
    try {
      await navigator.clipboard.writeText(value)
      if (id === sequence.current) notify(key)
    } catch {
      if (id === sequence.current) notify('manual', '', true)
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
  if (loading) return h('div', { role: 'status' }, t('loading'))
  if (settings)
    return h(Settings, {
      t,
      store,
      prefs,
      failed,
      busy,
      note,
      scheme,
      button,
      space,
      warn,
      setSettings,
      setReveal,
    })
  const sample = `curl 'https://jsonplaceholder.typicode.com/posts/1' -H 'Accept: application/json'`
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
    h(
      'article',
      {
        onKeyDown: (e) => {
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
        h(
          'small',
          { role: 'status', className: failed ? 'bad' : '' },
          t(
            failed
              ? 'failed'
              : busy
                ? 'busy'
                : saving
                  ? 'saving'
                  : memory && (text || result)
                    ? 'memory'
                    : excluded
                      ? 'redacted'
                      : result
                        ? 'saved'
                        : text
                          ? 'draft'
                          : 'idle',
          ),
        ),
        !text && button('sample', () => importCurl(sample)),
        button('clear', clearAll, { disabled: busy }),
        button('settings', () => {
          warn('')
          setReveal(false)
          setSettings(true)
        }),
      ),
      h(
        'div',
        { className: 'bar' },
        address,
        button(busy ? 'cancel' : 'send', busy ? store.cancel : run, {
          className: 'primary',
          disabled: !busy && !text.trim(),
          title: limits,
        }),
      ),
      h(
        Split,
        { t, full },
        h(RequestPanel, {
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
        t(!prefs.remember && !prefs.responses ? 'memory' : 'policy'),
        space,
        h('span', null, limits),
      ),
    ),
  )
}

export { Panel }
