import { createElement as h, useRef, useState, useLayoutEffect, useMemo } from 'react'
import { addQuote } from './share.js'
import { glyphs } from './controls.js'
import { symbol } from './RequestTabs.js'
import { jsonTokens } from './json.js'
import css from './share.css'

export function ShareDialog({ t, ctx, preview, close }) {
  const ref = useRef(null),
    committed = useRef(false)
  const [error, setError] = useState('')
  const { target, name, snapshot } = preview
  const source = snapshot.pathHidden
    ? t('shareSelection')
    : snapshot.path && snapshot.path !== '$'
      ? snapshot.path
      : t('shareFull')
  const content = useMemo(() => {
    if (!snapshot.json || snapshot.large) return snapshot.body
    return jsonTokens(snapshot.body).map(([kind, text], i) =>
      kind ? h('span', { key: i, className: 'tok-' + kind }, text) : text,
    )
  }, [snapshot])
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  function confirm() {
    if (committed.current) return
    committed.current = true
    const problem = addQuote(ctx.uiSession.adapter.current, target, snapshot)
    if (problem) {
      committed.current = false
      setError(problem)
      return
    }
    ref.current.close()
    try {
      ctx.layout.selectPanel(null)
      close()
    } catch {
      ref.current.showModal()
      setError('shareInserted')
    }
  }
  return h(
    'dialog',
    {
      ref,
      className: 'prefs-confirm curvo-share',
      'aria-labelledby': 'curvo-share-title',
      'aria-describedby':
        'curvo-share-target curvo-share-notice' +
        (snapshot.sensitive ? ' curvo-share-warning' : '') +
        (snapshot.large ? ' curvo-share-long' : ''),
      onCancel: close,
      onKeyDown: (e) => e.stopPropagation(),
    },
    h('style', null, css),
    h(
      'header',
      null,
      symbol(glyphs.share, 18),
      h('strong', { id: 'curvo-share-title' }, t('share')),
      h(
        'button',
        { type: 'button', className: 'share-close', 'aria-label': t('shareClose'), onClick: close },
        symbol(glyphs.findClose),
      ),
    ),
    h(
      'p',
      { className: 'share-session', id: 'curvo-share-target' },
      h('span', null, t('shareTarget')),
      h('b', { title: name }, name),
    ),
    h(
      'section',
      { className: 'share-preview tree', 'aria-label': source },
      h(
        'div',
        { className: 'share-meta' },
        snapshot.source && h('b', { 'data-verb': snapshot.source.method }, snapshot.source.method),
        h(
          'span',
          { className: 'share-origin', title: snapshot.title },
          snapshot.source?.name || (snapshot.json ? 'JSON' : t('shareText')),
        ),
        (snapshot.source || snapshot.json) && h('small', null, snapshot.shape),
      ),
      h('code', { className: 'share-path', title: snapshot.title }, snapshot.title),
      h('pre', { tabIndex: 0, className: 'code' }, content),
    ),
    h('p', { id: 'curvo-share-notice' }, t('shareNotice')),
    snapshot.sensitive &&
      h(
        'p',
        { id: 'curvo-share-warning', className: 'warn' },
        t(snapshot.pathHidden ? 'sharePathHidden' : 'shareSensitive'),
      ),
    snapshot.large && h('p', { id: 'curvo-share-long', className: 'warn' }, t('shareLong')),
    error && h('p', { role: 'alert', className: 'bad' }, t(error)),
    h(
      'div',
      null,
      h(
        'button',
        { type: 'button', onClick: close },
        t(error === 'shareInserted' ? 'shareClose' : 'dismissAction'),
      ),
      error !== 'shareInserted' &&
        h(
          'button',
          {
            type: 'button',
            className: 'confirm-action',
            disabled: !!error && error !== 'shareBusy',
            onClick: confirm,
          },
          t(error === 'shareBusy' ? 'shareRetry' : 'shareConfirm'),
        ),
    ),
  )
}
