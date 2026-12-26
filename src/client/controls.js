import { createElement as h } from 'react'
function Icon({ size = 18, stroke = 'var(--dsw-alias-label-primary)' }) {
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 36 36',
      fill: 'none',
      stroke,
      strokeWidth: size <= 20 ? 2.5 : 2.4,
      strokeLinejoin: 'round',
      strokeLinecap: 'round',
      'aria-hidden': true,
    },
    h('path', {
      d: 'M28 4V11L26.5 9.5a12 12 0 1 0 0 17l2.5-2.5a2.83 2.83 0 0 0-4-4l-2.5 2.5a6.36 6.36 0 1 1 0-9',
    }),
  )
}
const glyphs = {
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  started: 'M5 12l4 4L19 6',
  share: 'M19 3H5a2 2 0 0 0-2 2v16l5-4h11a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM9 10h6m-3-3v6',
  reset: 'M3 5v6h6M3.5 10a8.5 8.5 0 1 1 1.8 7',
  findJson: 'M19 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l5 5',
  findPrev: 'M6 15l6-6 6 6',
  findNext: 'M6 9l6 6 6-6',
  findClose: 'M6 6l12 12M18 6 6 18',
  settings:
    'M10 2h4l.7 2.5 2.1.9L19 4.2l2 3-1.6 2 .6 1.6 2 .5v3.4l-2 .5-.9 1.8 1.2 2.1-2.7 2.1-2.2-1.5-1.2.4L14 22h-4l-.5-2.1-1.8-.7-2 1.2-2.4-2.7 1.1-2-1-1.7L2 13.7v-3.4l2-.5.8-1.9-1.1-2L6.3 4l2 1.1 1.2-.5Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
  clear: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  copy: 'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM4 16q-1 0-1-2V5q0-2 2-2h9q2 0 2 1',
  wrap: 'M3 5h18M3 11h14a4 4 0 0 1 0 8h-6m3-3-3 3 3 3M3 18h3',
  grow: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  restore: 'M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4',
  foldAll: 'M7 3l5 5 5-5M4 12h16M7 21l5-5 5 5',
  openAll: 'M7 8l5-5 5 5M4 12h16M7 16l5 5 5-5',
  addRow: 'M5 12h14M12 5v14',
  remove: 'M6 6l12 12M18 6 6 18',
  format: 'M4 5h16M9 10h11M9 15h8M4 20h16M3 9l3 3-3 3',
}
const compact = new Set([
  'share',
  'download',
  'started',
  'settings',
  'clear',
  'copy',
  'wrap',
  'grow',
  'restore',
  'foldAll',
  'openAll',
  'remove',
  'findJson',
  'findPrev',
  'findNext',
  'findClose',
])
function action(t, key, onClick, props = {}, label = t(key)) {
  const brand = key === 'send' || key === 'cancel'
  if (!brand && !glyphs[key]) return h('button', { type: 'button', key, onClick, ...props }, label)
  const only = compact.has(key),
    name = props['aria-label'] || t(key)
  const icon = brand
    ? h(Icon, { size: 20, stroke: 'currentColor' })
    : h(
        'svg',
        {
          width: 16,
          height: 16,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
        },
        h('path', { d: glyphs[key] }),
      )
  return h(
    'button',
    {
      type: 'button',
      key,
      onClick,
      ...props,
      title: props.title ? name + ' · ' + props.title : name,
      'aria-label': name,
      className: [props.className, 'apd-action', only ? 'apd-icon' : '', 'apd-' + key]
        .filter(Boolean)
        .join(' '),
    },
    icon,
    only ? null : name,
  )
}

export { Icon, action, glyphs }
