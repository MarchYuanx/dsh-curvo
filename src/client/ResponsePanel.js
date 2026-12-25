import { createElement as h } from 'react'
import { byteSize } from './download.js'
import { JsonView } from './JsonView.js'
function ResponsePanel({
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
}) {
  const suffix = result?.truncated ? '+' : ''
  const info = h(
    'div',
    { className: 'line' },
    h('strong', null, t('response')),
    space,
    result &&
      h(
        'b',
        { className: 'pill ' + (result.status >= 400 ? 'bad' : result.status >= 300 ? 'warn' : 'good') },
        `${result.status} ${result.reason}`,
      ),
    result && h('small', null, `${result.ms} ms`),
    result &&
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
    )
  const response = result
    ? h(
        'section',
        { className: 'response-panel' },
        info,
        active === 'pretty' ? h(JsonView, { pretty, t, wrap, toolbar }) : toolbar(),
        result.truncated && active === 'raw' && h('div', { className: 'alert warn' }, t('truncated')),
        active !== 'pretty' &&
          h(
            'pre',
            { key: active, tabIndex: 0, style: { whiteSpace: wrap ? 'pre-wrap' : 'pre' } },
            content || t('none'),
          ),
        feedback,
      )
    : h(
        'section',
        { className: 'response-panel' },
        info,
        busy && h('progress', { 'aria-label': t('busy') }),
        h(
          'div',
          { className: 'empty', role: 'status' },
          error
            ? h('span', { className: 'bad' }, error)
            : h('div', null, h('b', null, '{ }'), t(busy ? 'busy' : 'empty')),
        ),
        feedback,
      )
  return response
}

export { ResponsePanel }
