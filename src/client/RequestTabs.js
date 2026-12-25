import { createElement as h, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { glyphs } from './controls.js'

export function symbol(path, size = 16) {
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      stroke: 'currentColor',
      fill: 'none',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': true,
    },
    h('path', { d: path }),
  )
}

function Rename({ t, tab, done }) {
  const completed = useRef(false)
  function finish(value) {
    if (completed.current) return
    completed.current = true
    done(value?.trim())
  }
  return h('input', {
    autoFocus: true,
    defaultValue: tab.title,
    maxLength: 80,
    spellCheck: false,
    'aria-label': t('rtRename'),
    placeholder: t('rtAutomatic'),
    title: t('rtAutomatic'),
    onFocus: (e) => e.target.select(),
    onBlur: (e) => finish(e.target.value),
    onKeyDown: (e) => {
      e.stopPropagation()
      if (e.nativeEvent.isComposing) return
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault()
        finish(e.key === 'Enter' ? e.currentTarget.value : undefined)
      }
    },
  })
}

export function Menu({ anchor, children, label, dismiss, dismissOnScroll = true }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current,
      win = el.ownerDocument.defaultView
    function hide() {
      dismiss(false)
    }
    function sync() {
      if (!el.matches(':popover-open')) hide()
    }
    function scroll(e) {
      if (!el.contains(e.target)) hide()
    }
    function pointerDown(e) {
      if (!el.contains(e.target)) hide()
    }
    el.showPopover()
    const width = el.offsetWidth,
      height = el.offsetHeight
    el.style.left = Math.max(8, Math.min(anchor.x, win.innerWidth - width - 8)) + 'px'
    const top = anchor.y + height + 8 <= win.innerHeight ? anchor.y : anchor.above - height
    el.style.top = Math.max(8, Math.min(top, win.innerHeight - height - 8)) + 'px'
    const first = el.querySelector('[aria-current=true]') || el.querySelector('button:enabled')
    first?.focus({ preventScroll: true })
    if (first) el.scrollTop = Math.max(0, first.offsetTop - el.clientHeight / 2)
    el.addEventListener('toggle', sync)
    win.addEventListener('pointerdown', pointerDown, true)
    win.addEventListener('resize', hide)
    if (dismissOnScroll) win.addEventListener('scroll', scroll, true)
    return () => {
      win.removeEventListener('resize', hide)
      win.removeEventListener('pointerdown', pointerDown, true)
      win.removeEventListener('scroll', scroll, true)
      el.removeEventListener('toggle', sync)
      if (el.matches(':popover-open')) el.hidePopover()
    }
  }, [anchor, dismissOnScroll])
  function keys(e) {
    e.stopPropagation()
    const items = [...ref.current.querySelectorAll('button:enabled')]
    const i = items.indexOf(e.target)
    if (e.key === 'Tab') return dismiss(true)
    if (e.key === 'Escape') {
      e.preventDefault()
      return dismiss(true)
    }
    const index = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: items.length - 1 }[e.key]
    if (!Number.isInteger(index)) return
    e.preventDefault()
    items[(index + items.length) % items.length]?.focus()
  }
  return h(
    'div',
    { ref, popover: 'manual', className: 'rt-menu', role: 'menu', 'aria-label': label, onKeyDown: keys },
    children,
  )
}

export function RequestTabs({ t, tabs, active, onAction }) {
  const rail = useRef(null),
    drag = useRef(null),
    lastMenu = useRef(null)
  const [menu, setMenu] = useState(null),
    [editing, setEditing] = useState(null),
    [drop, setDrop] = useState(null)
  const full = tabs.length >= 10
  const order = JSON.stringify(tabs.map((tab) => tab.id))
  function tabButton(id) {
    return [...rail.current.querySelectorAll('[role=tab]')].find((el) => el.dataset.id === String(id))
  }
  useLayoutEffect(() => {
    const el = tabButton(active)?.parentElement
    if (!el) return
    const area = rail.current.getBoundingClientRect(),
      rect = el.getBoundingClientRect()
    if (rect.left < area.left) rail.current.scrollLeft += rect.left - area.left
    else if (rect.right > area.right) rail.current.scrollLeft += rect.right - area.right
  }, [active, order, editing])
  useEffect(() => {
    const el = rail.current
    function wheel(e) {
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return
      const before = el.scrollLeft
      el.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 24 : 1)
      if (el.scrollLeft !== before) e.preventDefault()
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => el.removeEventListener('wheel', wheel)
  }, [])
  function dismiss(restore) {
    setMenu(null)
    if (restore) menu?.trigger.focus({ preventScroll: true })
  }
  function openMenu(e, id, context = false) {
    e.preventDefault()
    e.stopPropagation()
    const trigger = e.currentTarget,
      rect = trigger.getBoundingClientRect()
    if (!context && e.detail > 0 && lastMenu.current === trigger) {
      lastMenu.current = null
      return dismiss(false)
    }
    const atPoint = context && (e.clientX || e.clientY)
    setMenu({
      id,
      trigger,
      x: atPoint ? e.clientX : rect.left,
      y: atPoint ? e.clientY : rect.bottom + 5,
      above: atPoint ? e.clientY : rect.top - 5,
    })
  }
  function act(action, id) {
    dismiss(false)
    if (action === 'rename') return setEditing(id)
    onAction(action, id)
  }
  function keydown(e, tab, i) {
    const index = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
    if (Number.isInteger(index)) {
      const target = tabs[(index + tabs.length) % tabs.length]
      if (e.altKey) onAction('move', tab.id, target.id)
      else {
        onAction('select', target.id)
        tabButton(target.id)?.focus({ preventScroll: true })
      }
    } else if (e.key === 'F2') act('rename', tab.id)
    else if (e.key === 'Delete') act('close', tab.id)
    else if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) openMenu(e, tab.id, true)
    else return
    e.preventDefault()
    e.stopPropagation()
  }
  function status(tab) {
    if (tab.busy) return null
    const key = tab.unread === 'error' ? 'rtError' : tab.unread === 'ok' ? 'rtSuccess' : null
    return key
      ? h('span', { className: `rt-status ${key}`, role: 'img', 'aria-label': t(key), title: t(key) })
      : null
  }
  function endDrag() {
    drag.current = null
    setDrop(null)
  }
  function renderTab(tab, i) {
    const { id, title, method } = tab,
      current = id === active
    const close = t('rtClose') + ' · ' + title
    return h(
      'div',
      {
        key: id,
        className: 'rt-item' + (current ? ' current' : '') + (drop === id ? ' target' : ''),
        role: 'presentation',
        draggable: editing === null,
        onDragStart: (e) => {
          drag.current = id
          e.dataTransfer.effectAllowed = 'move'
          e.dataTransfer.setData('application/x-curvo-tab', String(id))
        },
        onDragOver: (e) => {
          if (drag.current === null) return
          e.preventDefault()
          e.dataTransfer.dropEffect = 'move'
          setDrop(id)
          const rect = rail.current.getBoundingClientRect()
          if (e.clientX < rect.left + 24) rail.current.scrollLeft -= 18
          else if (e.clientX > rect.right - 24) rail.current.scrollLeft += 18
        },
        onDrop: (e) => {
          const from = drag.current
          if (from === null) return
          e.preventDefault()
          endDrag()
          if (from !== id) onAction('move', from, id)
        },
        onDragEnd: endDrag,
      },
      editing === id
        ? h(Rename, {
            t,
            tab,
            done: (value) => {
              setEditing(null)
              if (value !== undefined && value !== title) onAction('rename', id, value)
            },
          })
        : h(
            'button',
            {
              type: 'button',
              className: 'rt-tab',
              role: 'tab',
              'data-id': id,
              'aria-selected': current,
              'aria-busy': tab.busy,
              tabIndex: current ? 0 : -1,
              title: method + ' ' + title,
              onClick: () => onAction('select', id),
              onDoubleClick: () => act('rename', id),
              onContextMenu: (e) => openMenu(e, id, true),
              onKeyDown: (e) => keydown(e, tab, i),
            },
            h('span', { 'data-verb': method }, method),
            h('span', { className: 'rt-name' }, title),
            status(tab),
          ),
      h(
        'button',
        {
          type: 'button',
          className: 'rt-close',
          title: close,
          'aria-label': close,
          tabIndex: current ? 0 : -1,
          onClick: () => act('close', id),
        },
        symbol(glyphs.remove, 14),
      ),
    )
  }
  function tools(id) {
    const i = tabs.findIndex((tab) => tab.id === id)
    const actions = [
      ['new', 'rtNew', full],
      ['duplicate', 'rtDuplicate', full],
      ['rename', 'rtRename'],
      ['copy', 'rtCopy'],
      ['close', 'rtClose'],
      ['others', 'rtOthers', tabs.length < 2],
      ['right', 'rtRight', i === tabs.length - 1],
    ]
    return actions.map(([action, label, disabled]) =>
      h(
        'button',
        {
          type: 'button',
          key: action,
          role: 'menuitem',
          tabIndex: -1,
          disabled,
          title: disabled && full && ['new', 'duplicate'].includes(action) ? t('rtLimit') : undefined,
          className: action === 'close' ? 'rt-separate' : '',
          onClick: () => act(action, id),
        },
        t(label),
      ),
    )
  }
  function allTabs() {
    return tabs.map((tab) =>
      h(
        'button',
        {
          key: tab.id,
          type: 'button',
          role: 'menuitem',
          tabIndex: -1,
          'aria-current': tab.id === active,
          title: tab.title,
          onClick: () => act('select', tab.id),
        },
        h('span', { 'data-verb': tab.method }, tab.method),
        h('span', { className: 'rt-name' }, tab.title),
        status(tab),
        tab.id === active && symbol('M5 12l4 4L19 6'),
      ),
    )
  }
  function menuButton(id, label, icon) {
    return h(
      'button',
      {
        type: 'button',
        className: 'rt-tool rt-list',
        'aria-label': t(label),
        title: t(label),
        'aria-haspopup': 'menu',
        'aria-expanded': !!menu && menu.id === id,
        onPointerDown: (e) => {
          lastMenu.current = menu?.trigger === e.currentTarget ? e.currentTarget : null
        },
        onClick: (e) => openMenu(e, id),
      },
      icon,
    )
  }
  return h(
    'div',
    { className: 'request-tabs' },
    h(
      'div',
      { className: 'rt-rail', ref: rail, role: 'tablist', 'aria-label': t('rtTabs') },
      tabs.map(renderTab),
    ),
    h(
      'button',
      {
        type: 'button',
        className: 'rt-tool',
        'aria-label': t('rtNew'),
        title: t(full ? 'rtLimit' : 'rtNew'),
        disabled: full,
        onClick: () => act('new', active),
      },
      symbol(glyphs.addRow),
    ),
    menuButton(null, 'rtList', symbol('M5 9l7 7 7-7')),
    menu &&
      h(
        Menu,
        { anchor: menu, dismiss, label: t(menu.id === null ? 'rtList' : 'rtActions') },
        menu.id === null ? allTabs() : tools(menu.id),
      ),
  )
}
