import { createElement as h, useLayoutEffect, useRef } from 'react'
import { byteSize } from './download.js'
import { JsonView } from './JsonView.js'
function ResponsePanel({
  share,
  t,
  result,
  previousResponse,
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
  ui,
}) {
  const textView = useRef(null)
  function recordScroll(box) {
    if (!ui) return
    const positions = (ui.responseScroll ??= {})
    positions[active] = { top: box.scrollTop, left: box.scrollLeft }
  }
  useLayoutEffect(() => {
    const box = textView.current
    if (!ui || !box) return
    const positions = (ui.responseScroll ??= {})
    box.scrollTop = positions[active]?.top ?? 0
    box.scrollLeft = positions[active]?.left ?? 0
    return () => {
      if (box.isConnected) recordScroll(box)
    }
  }, [active, result, ui])
  const suffix = result?.truncated ? '+' : ''
  const showStats = result && !busy
  const info = h(
    'div',
    { className: 'line' },
    h('strong', null, t('response')),
    result &&
      !busy &&
      (error || previousResponse) &&
      h(
        'small',
        {
          className: 'previous-note warn',
          role: 'status',
          title: error ? error + ' ' + t('keptResponse') : t('keptResponse'),
        },
        t(error ? 'keptResponse' : 'previousResponse'),
        ' ',
        error,
      ),
    space,
    showStats &&
      h(
        'b',
        { className: 'pill ' + (result.status >= 400 ? 'bad' : result.status >= 300 ? 'warn' : 'good') },
        `${result.status} ${result.reason}`,
      ),
    showStats && h('small', null, `${result.ms} ms`),
    showStats &&
      h(
        'small',
        { title: `${result.bytes.toLocaleString()} B${suffix}` },
        byteSize(result.bytes) + suffix,
      ),
    button(full ? 'restore' : 'grow', () => maximize(!full)),
  )
  const toolbar = (...extra) =>
    h(
      'nav',
      { key: 'toolbar' },
      ...(pretty ? ['pretty', 'raw', 'headers'] : ['raw', 'headers']).map((k) =>
        button(
          k,
          () => {
            warn('')
            setView(k)
          },
          { 'aria-pressed': active === k },
        ),
      ),
      space,
      ...extra,
      button('wrap', () => setWrap(!wrap), { 'aria-pressed': wrap }),
      button(toast?.key === 'started' ? 'started' : 'download', download, {
        disabled: !content || !!spec.blocked,
        'aria-label': t(spec.blocked || (!content ? 'none' : spec.label)),
      }),
      button(
        'copy',
        () =>
          copy(
            content,
            active === 'pretty'
              ? 'copiedPretty'
              : active === 'headers'
                ? 'copiedResponseHeaders'
                : result.truncated
                  ? 'copiedPartial'
                  : 'copiedRaw',
          ),
        { disabled: !content },
      ),
      active !== 'headers' &&
        button('share', () => share({ text: content, json: spec.ext === 'json' }), {
          disabled: busy || !content?.trim() || !!spec.blocked,
        }),
    )
  const body = result
    ? h(
        'div',
        { className: 'response-content', inert: busy ? true : undefined },
        active === 'pretty'
          ? h(JsonView, { pretty, t, wrap, toolbar, ui, copy, busy, share: spec.blocked ? null : share })
          : toolbar(),
        result.truncated && active === 'raw' && h('div', { className: 'alert warn' }, t('truncated')),
        active !== 'pretty' &&
          h(
            'pre',
            {
              key: active,
              ref: textView,
              onScroll: (event) => recordScroll(event.currentTarget),
              tabIndex: 0,
              style: { whiteSpace: wrap ? 'pre-wrap' : 'pre' },
            },
            content || t('none'),
          ),
      )
    : h(
        'div',
        { className: 'response-content' },
        h(
          'div',
          { className: 'empty', role: 'status' },
          error
            ? h('span', { className: 'bad' }, error)
            : h('div', null, h('b', null, '{ }'), t(busy ? 'busy' : 'empty')),
        ),
      )
  return h(
    'section',
    { className: 'response-panel', 'aria-busy': busy },
    info,
    h(
      'div',
      { className: 'response-stage' },
      body,
      busy &&
        h(
          'div',
          { className: 'response-mask' },
          h('div', { className: 'response-progress', role: 'progressbar', 'aria-label': t('busy') }),
        ),
    ),
    feedback,
  )
}

export { ResponsePanel }
