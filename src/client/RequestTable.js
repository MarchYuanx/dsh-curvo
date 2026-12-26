import { createElement as h, useLayoutEffect, useRef } from 'react'
import { missingCredential } from '../shared/draft.js'
import { enabled, sensitive, withParams, copyPair, typeOf } from './request.js'
import { isManaged } from '../shared/curl.js'
function RequestTable({
  t,
  name,
  f,
  change,
  busy,
  store,
  masked,
  button,
  visible,
  setEditingKey,
  note,
}) {
  const rows = f[name]
  const firstMissing = useRef(null)
  const missing =
    name === 'headers' && note === 'missingCredential' ? rows.findIndex(missingCredential) : -1
  useLayoutEffect(() => {
    if (missing < 0) return
    firstMissing.current?.focus()
    firstMissing.current?.select()
  }, [missing])
  const update = (next) =>
    change(name === 'query' ? { query: next, url: withParams(f.url, next) } : { headers: next })
  const editable = (r) => name === 'query' || !isManaged(r[0])
  const candidates = rows.filter(editable),
    count = candidates.filter(enabled).length
  const check = (label, checked, onChange, disabled, mixed = false) =>
    h('input', {
      type: 'checkbox',
      checked,
      disabled: busy || disabled,
      'aria-label': label,
      title: label,
      ref: (el) => {
        if (el) el.indeterminate = mixed
      },
      onChange: (e) => onChange(e.target.checked),
    })
  const trs = rows.map((pair, i) => {
    const managed = name === 'headers' && isManaged(pair[0])
    // Keep original indices so editing or deleting a visible row never targets a hidden one.
    if (managed && !visible[i]) return null
    function field(j) {
      const label = t(j ? 'value' : 'key')
      return h(
        'td',
        null,
        h('input', {
          ref: j === 1 && missing === i ? firstMissing : undefined,
          'aria-invalid': (j === 1 && missing === i) || undefined,
          value: pair[j],
          type: masked && name === 'headers' && j === 1 && sensitive(pair[0]) ? 'password' : 'text',
          autoComplete: 'off',
          spellCheck: false,
          disabled: busy,
          readOnly: managed && j === 1,
          placeholder: label,
          'aria-label': label + ' ' + (i + 1),
          onFocus: name === 'headers' && j === 0 ? () => setEditingKey(i) : undefined,
          onBlur: name === 'headers' && j === 0 ? () => setEditingKey(null) : undefined,
          onChange: (e) => {
            const next = rows.slice()
            next[i] = copyPair(pair, pair.slice())
            next[i][j] = e.target.value
            update(next)
          },
        }),
      )
    }
    const box = check(
      managed ? t('managed') : t('enabled') + ' ' + (pair[0] || i + 1),
      !managed && enabled(pair),
      (on) => store.toggleRows(f, name, on, i),
      managed,
    )
    return h(
      'tr',
      {
        key: i,
        title: managed ? t('managed') : undefined,
        className: managed ? 'managed' : enabled(pair) ? '' : 'off',
      },
      h('td', null, box),
      field(0),
      field(1),
      h(
        'td',
        null,
        button(
          'remove',
          () => update(rows.filter((_, j) => j !== i)),
          { disabled: busy, title: t('remove'), 'aria-label': t('remove') },
          '×',
        ),
      ),
    )
  })
  const all = check(
    t('allRows'),
    count > 0 && count === candidates.length,
    (on) => store.toggleRows(f, name, on),
    !candidates.length,
    count > 0 && count < candidates.length,
  )
  const head = h(
    'thead',
    null,
    h('tr', null, h('th', null, all), h('th', null, t('key')), h('th', null, t('value')), h('th')),
  )
  const auto = name === 'headers' && (f.body || f.explicit) && typeOf(rows) === 'autoType'
  return h(
    'div',
    { className: 'scroll' },
    h('table', null, head, h('tbody', null, trs)),
    auto &&
      h(
        'div',
        { className: 'alert' },
        t('automatic') + ' · Content-Type: application/x-www-form-urlencoded',
      ),
    button(
      'addRow',
      () => update([...rows, ['', '']]),
      { className: 'add', disabled: busy },
      '+ ' + t('addRow'),
    ),
  )
}

export { RequestTable }
