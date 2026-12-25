import { createElement as h, useLayoutEffect, useRef } from 'react'
import { enabled, isType, headerText, typeOf } from './request.js'
import { isManaged } from '../shared/curl.js'
import { BodyFormats } from './Picker.js'
import { RequestTable } from './RequestTable.js'
function RequestPanel({
  t,
  cursor,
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
}) {
  const area = useRef(null)
  useLayoutEffect(() => {
    const el = area.current
    if (!el || !cursor) return
    const saved = cursor[tab]
    if (saved) {
      el.setSelectionRange(saved.start, saved.end)
      el.scrollTop = saved.top
      el.scrollLeft = saved.left
    }
    return () => {
      cursor[tab] = {
        start: el.selectionStart,
        end: el.selectionEnd,
        top: el.scrollTop,
        left: el.scrollLeft,
      }
    }
  }, [tab, cursor, masked, privateCurl])
  const tabs = ['params', 'requestHeaders', 'requestBody', 'curl']
  const editor =
    tab === 'curl' && prefs.maskCurl && !reveal && privateCurl
      ? h('div', { className: 'empty' }, t('hidden'))
      : tab === 'curl'
        ? h('textarea', {
            ref: area,
            className: 'curl-editor',
            value: text,
            readOnly: busy,
            placeholder: t('intro') + '\n\n' + sample,
            spellCheck: false,
            'aria-invalid': !!f.issue && note === f.issue,
            'aria-label': t('curlImport'),
            onPaste: (e) => {
              setReveal(false)
              const el = e.currentTarget
              const pasted = e.clipboardData.getData('text/plain')
              // Textareas normalize CRLF. Keep the original full command when available.
              if (
                !busy &&
                pasted.includes('\r\n') &&
                el.selectionStart === 0 &&
                el.selectionEnd === el.value.length
              ) {
                e.preventDefault()
                importCurl(pasted)
              }
            },
            onChange: (e) => importCurl(e.target.value),
          })
        : f.issue
          ? h('div', { className: 'empty' }, t('invalid'))
          : tab === 'requestBody'
            ? h('textarea', {
                ref: area,
                value: f.body,
                readOnly: busy,
                placeholder: t('requestBody'),
                spellCheck: false,
                'aria-label': t(tab),
                onChange: (e) => change({ body: e.target.value, explicit: false }),
              })
            : h(RequestTable, {
                t,
                name: tab === 'params' ? 'query' : 'headers',
                f,
                change,
                busy,
                store,
                masked,
                button,
              })
  const mime = typeOf(f.headers)
  const tools =
    tab === 'requestBody' && !f.issue
      ? h(
          'div',
          { className: 'line' },
          h(BodyFormats, {
            t,
            value: mime,
            disabled: busy,
            custom: f.headers.find((r) => enabled(r) && isType(r))?.[1],
            onChange: (k) => store.setType(f, k),
          }),
          button('format', () => store.formatBody(f), { disabled: busy || !bodyPretty }),
          button('copy', () => copy(f.body, 'copiedBody'), { disabled: !f.body }),
        )
      : null
  const headerCopy = tab === 'requestHeaders' ? headerText(f.headers, masked) : ''
  return h(
    'section',
    null,
    h(
      'nav',
      { 'aria-label': t('request') },
      ...tabs.map((k) => {
        const list = k === 'params' ? f.query : k === 'requestHeaders' ? f.headers : []
        const used = list.filter((r) => enabled(r) && (k === 'params' || !isManaged(r[0]))).length
        const count = used === list.length ? used : used + '/' + list.length
        return button(
          k,
          () => {
            setReveal(false)
            setTab(k)
          },
          { 'aria-pressed': tab === k },
          t(k) + (count ? ' · ' + count : ''),
        )
      }),
      space,
      privateCurl &&
        ((tab === 'curl' && prefs.maskCurl) || (tab === 'requestHeaders' && prefs.mask)) &&
        button(reveal ? 'conceal' : 'reveal', () => setReveal(!reveal)),
      tab === 'curl' && button('copy', () => copy(text, 'copiedCurl'), { disabled: !text }),
      tab === 'requestHeaders' &&
        button('copy', () => copy(headerCopy, 'copiedHeaders'), {
          disabled: !headerCopy,
          'aria-label': t('copyHeaders'),
        }),
    ),
    tools,
    f.issue && tab === 'curl' && h('div', { className: 'alert warn' }, t(f.issue)),
    editor,
  )
}

export { RequestPanel }
