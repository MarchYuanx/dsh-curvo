import { createElement as h, useState, useRef } from 'react'
const clampSplit = (n) => Math.min(72, Math.max(18, n))
function Split({ t, full, children, shared }) {
  const [part, updatePart] = useState(() => clampSplit(shared?.part ?? 40)),
    drag = useRef(null)
  function setPart(next) {
    if (shared) shared.part = next
    updatePart(next)
    if (!drag.current) shared?.savePart()
  }
  const handle = h('div', {
    role: 'separator',
    tabIndex: 0,
    className: 'grip',
    title: t('resize'),
    'aria-label': t('resize'),
    'aria-orientation': 'horizontal',
    'aria-valuemin': 18,
    'aria-valuemax': 72,
    'aria-valuenow': Math.round(part),
    onPointerDown: (e) => {
      if (e.button !== 0) return
      const el = e.currentTarget
      el.setPointerCapture(e.pointerId)
      drag.current = {
        id: e.pointerId,
        y: e.clientY,
        start: el.previousElementSibling.offsetHeight,
        total: el.parentElement.clientHeight - el.offsetHeight,
      }
    },
    onPointerMove: (e) => {
      const d = drag.current
      if (d?.id === e.pointerId && d.total > 0)
        setPart(clampSplit((100 * (d.start + e.clientY - d.y)) / d.total))
    },
    onLostPointerCapture: (e) => {
      if (drag.current?.id !== e.pointerId) return
      drag.current = null
      shared?.savePart()
    },
    onDoubleClick: () => setPart(40),
    onKeyDown: (e) => {
      if (['ArrowUp', 'ArrowDown', 'Home'].includes(e.key)) {
        e.preventDefault()
        setPart(e.key === 'Home' ? 40 : clampSplit(part + (e.key === 'ArrowUp' ? -4 : 4)))
      }
    },
  })
  return h(
    'div',
    {
      className: 'panes' + (full ? ' full' : ''),
      style: {
        gridTemplateRows: full
          ? '0 0 1fr'
          : `minmax(116px,${part}fr) 16px minmax(165px,${100 - part}fr)`,
      },
    },
    children[0],
    handle,
    children[1],
  )
}

export { Split }
