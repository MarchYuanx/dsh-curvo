import { createElement as h, useState } from 'react'
import { DEFAULT_TIMEOUT, MAX_TIMEOUT, validTimeout } from '../shared/timeout.js'
import { Icon } from './controls.js'
import css from './main.css'
function Settings({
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
}) {
  const [seconds, setSeconds] = useState(String(prefs.timeout))
  const [expanded, setExpanded] = useState(null)
  function info(label, id, hint) {
    return h(
      'span',
      { className: 'info-wrap' },
      h(
        'button',
        {
          type: 'button',
          className: 'setting-info',
          'aria-label': `${label} · ${t('info')}`,
          'aria-controls': id,
          'aria-expanded': expanded === id,
          onClick: () => setExpanded(expanded === id ? null : id),
        },
        h(
          'svg',
          {
            width: 15,
            height: 15,
            viewBox: '0 0 20 20',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 1.6,
            'aria-hidden': true,
          },
          h('circle', { cx: 10, cy: 10, r: 8 }),
          h('path', { d: 'M10 9.5v4M10 6.5v.1', strokeLinecap: 'round' }),
        ),
      ),
      h(
        'span',
        {
          id,
          hidden: expanded !== id,
          className: 'inline-hint',
          tabIndex: 0,
        },
        hint,
      ),
    )
  }
  function fieldTitle(label, hint, id) {
    return h('div', { className: 'setting-title' }, h('strong', null, label), info(label, id, hint))
  }
  function close() {
    setSettings(false)
    warn('')
  }
  async function resetSettings() {
    warn('')
    setReveal(false)
    store.reset()
    setSeconds(String(DEFAULT_TIMEOUT))
    await store.settled()
    if (!store.read().failed) warn('resetDone')
  }
  function setting(k) {
    const disabled = busy || (k === 'secrets' && !prefs.remember)
    return h(
      'div',
      { key: k, className: 'setting' },
      fieldTitle(t(k), t(k + 'Hint'), 'curvo-' + k),
      h(
        'button',
        {
          type: 'button',
          role: 'switch',
          className: 'switch',
          disabled,
          'aria-checked': prefs[k],
          'aria-label': t(k),
          'aria-describedby': 'curvo-' + k,
          onClick: () => {
            setReveal(false)
            warn('')
            store.configure(k, !prefs[k])
          },
        },
        h(
          'span',
          { className: 'switch-thumb', 'aria-hidden': true },
          h(
            'svg',
            {
              width: 12,
              height: 12,
              viewBox: '0 0 12 12',
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 1.9,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
            h('path', { d: 'M2.3 6.1 4.9 8.6 9.7 3.5' }),
          ),
        ),
      ),
    )
  }
  return h(
    'div',
    {
      className: 'apd',
      'data-scheme': scheme,
      onKeyDown: (e) => {
        if (e.key === 'Escape') {
          if (expanded) {
            if (e.target.id === expanded) e.target.previousElementSibling?.focus()
            setExpanded(null)
          } else close()
        }
      },
    },
    h('style', null, css),
    h(
      'div',
      { className: 'prefs' },
      h(
        'header',
        null,
        button('back', close, { autoFocus: true }, '← ' + t('back')),
        space,
        button('reset', resetSettings, { disabled: busy, title: t('resetHint') }),
      ),
      h('h1', null, t('networkSettings')),
      h(
        'section',
        null,
        h(
          'div',
          { className: 'setting' },
          fieldTitle(t('timeoutLabel'), t('timeoutHint'), 'curvo-timeout-hint'),
          h(
            'label',
            { className: 'timeout-field' },
            h('input', {
              type: 'number',
              min: 1,
              max: MAX_TIMEOUT,
              step: 1,
              value: seconds,
              disabled: busy,
              'aria-label': t('timeoutLabel'),
              'aria-describedby': 'curvo-timeout-hint',
              'aria-invalid': !validTimeout(Number(seconds)),
              onChange: (e) => {
                setSeconds(e.target.value)
                warn('')
              },
              onBlur: () => {
                const n = Number(seconds)
                if (validTimeout(n) && n !== prefs.timeout) store.configure('timeout', n)
                setSeconds(String(store.read().prefs.timeout))
              },
              onKeyDown: (e) => {
                if (e.key === 'Enter') e.currentTarget.blur()
              },
            }),
            t('seconds'),
          ),
        ),
      ),
      h('h1', null, t('privacy')),
      h('section', null, ...['remember', 'responses', 'secrets', 'mask', 'maskCurl'].map(setting)),
      h(
        'footer',
        null,
        h(
          'span',
          { role: 'status', className: failed ? 'bad' : 'good' },
          failed ? t('failed') : note ? t(note) : '',
        ),
        space,
        h(
          'span',
          { className: 'version' },
          h(Icon, { size: 15, stroke: 'currentColor' }),
          t('title'),
          h('small', null, 'v' + CURVO_VERSION),
        ),
      ),
    ),
  )
}

export { Settings }
