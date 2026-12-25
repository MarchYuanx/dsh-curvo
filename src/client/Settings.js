import { createElement as h, useState, useRef } from 'react'
import { MAX_TIMEOUT, validTimeout } from '../shared/timeout.js'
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
  available,
}) {
  const [seconds, setSeconds] = useState(String(prefs.timeout))
  const dialog = useRef(null)
  const [action, setAction] = useState(null)
  const [working, setWorking] = useState(false)
  function confirmAction(key) {
    warn('')
    setAction(key)
    dialog.current.showModal()
  }
  function fieldTitle(label) {
    return h('div', { className: 'setting-title' }, h('strong', null, label))
  }
  function close() {
    setSettings(false)
    warn('')
  }
  async function applyAction() {
    if (busy || working) return
    dialog.current.close()
    setWorking(true)
    warn('')
    setReveal(false)
    try {
      if (action === 'clearLocal') {
        warn((await store.clearLocal()) ? 'clearDone' : 'clearFailed')
      } else {
        store.reset()
        await store.settled()
        setSeconds(String(store.read().prefs.timeout))
        warn(store.read().failed ? 'failed' : 'resetDone')
      }
    } finally {
      setWorking(false)
    }
  }
  function setting(k) {
    const disabled =
      working || busy || (k === 'secrets' && !prefs.remember) || (k === 'restoreTabs' && !available)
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
          if (dialog.current?.open || working) return
          close()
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
        button('back', close, { autoFocus: true, disabled: working }, '← ' + t('back')),
        space,
        button('reset', () => confirmAction('reset'), {
          disabled: busy || working,
          title: t('resetHint'),
        }),
      ),
      h('h1', null, t('networkSettings')),
      h(
        'section',
        null,
        h(
          'div',
          { className: 'setting' },
          fieldTitle(t('timeoutLabel')),
          h(
            'label',
            { className: 'timeout-field' },
            h('input', {
              type: 'number',
              min: 1,
              max: MAX_TIMEOUT,
              step: 1,
              value: seconds,
              disabled: busy || working,
              'aria-label': t('timeoutLabel'),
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
      h('h1', null, t('localStorage')),
      h(
        'section',
        null,
        ...['restoreTabs', 'remember', 'responses', 'secrets'].map(setting),
        h(
          'div',
          { className: 'setting' },
          fieldTitle(t('clearLocal')),
          button('clearAction', () => confirmAction('clearLocal'), {
            className: 'danger',
            disabled: busy || working || !available,
            'aria-label': t('clearLocal'),
          }),
        ),
      ),
      h('h1', null, t('privacy')),
      h('section', null, ...['mask', 'maskCurl'].map(setting)),
      h(
        'dialog',
        {
          ref: dialog,
          className: 'prefs-confirm',
          'aria-labelledby': 'curvo-confirm-title',
          'aria-describedby': 'curvo-confirm-detail',
        },
        h('strong', { id: 'curvo-confirm-title' }, action && t(action)),
        h('p', { id: 'curvo-confirm-detail' }, action && t(action + 'Hint')),
        h(
          'div',
          null,
          button('dismissAction', () => dialog.current.close()),
          button(action === 'clearLocal' ? 'clearAction' : 'reset', applyAction, {
            disabled: busy || working,
            className: action === 'clearLocal' ? 'danger' : 'confirm-action',
          }),
        ),
      ),
      h(
        'footer',
        null,
        h(
          'span',
          {
            role: 'status',
            className: failed || note === 'clearFailed' || note === 'failed' ? 'bad' : 'good',
          },
          working
            ? t('applying')
            : note === 'clearFailed'
              ? t(note)
              : failed
                ? t('failed')
                : note
                  ? t(note)
                  : '',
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
