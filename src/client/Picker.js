import { createElement as h, useState, useRef, useEffect } from 'react'
import { menuBounds } from './layout.js'
import { types } from './request.js'
import { methods } from '../shared/curl.js'
function BodyFormats({ t, value, disabled, onChange, custom }) {
  const items = ['autoType', 'json', 'plain', 'xml', 'html', 'formData', 'noType']
  if (value === 'customType') items.push(value)
  return h(
    'div',
    { className: 'formats', role: 'radiogroup', 'aria-label': t('bodyType') },
    items.map((k) => {
      const label = ['json', 'xml', 'html'].includes(k) ? k.toUpperCase() : t(k)
      const hint = types[k] || (k === 'customType' ? custom : t('bodyHelp'))
      return h(
        'label',
        { key: k, title: hint },
        h('input', {
          type: 'radio',
          name: 'curvo-body-format',
          value: k,
          checked: k === value,
          disabled: disabled || k === 'customType',
          onChange: () => onChange(k),
        }),
        label,
      )
    }),
  )
}
function Picker({ t, value, disabled, onChange }) {
  const trigger = useRef(null),
    menu = useRef(null),
    wasOpen = useRef(false),
    [open, setOpen] = useState(false)
  const options = methods
  const caption = t('methodLabel')
  const arrow = (path, size = 15) =>
    h(
      'svg',
      {
        width: size,
        height: size,
        viewBox: '0 0 20 20',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        fill: 'none',
        'aria-hidden': true,
      },
      h('path', { d: path }),
    )
  function close(restore = true) {
    if (menu.current?.matches(':popover-open')) menu.current.hidePopover()
    setOpen(false)
    if (restore) trigger.current?.focus({ preventScroll: true })
  }
  function focusAt(index) {
    const items = menu.current.querySelectorAll('[role=option]:not(:disabled)')
    const item = items[(index + items.length) % items.length]
    item?.focus({ preventScroll: true })
    item?.scrollIntoView({ block: 'nearest' })
  }
  function show() {
    if (disabled) return
    const el = menu.current,
      win = el.ownerDocument.defaultView
    const bounds = menuBounds(
      trigger.current.getBoundingClientRect(),
      win.innerWidth,
      win.innerHeight,
      false,
    )
    for (const [k, v] of Object.entries(bounds)) el.style[k] = typeof v === 'number' ? v + 'px' : v
    el.showPopover()
    setOpen(true)
    focusAt(Math.max(0, options.indexOf(value)))
  }
  useEffect(() => {
    const el = menu.current,
      win = el.ownerDocument.defaultView
    function sync() {
      setOpen(el.matches(':popover-open'))
    }
    function dismiss(e) {
      if (el.matches(':popover-open') && !el.contains(e.target)) close(false)
    }
    el.addEventListener('toggle', sync)
    win.addEventListener('resize', dismiss)
    win.addEventListener('scroll', dismiss, true)
    return () => {
      el.removeEventListener('toggle', sync)
      win.removeEventListener('resize', dismiss)
      win.removeEventListener('scroll', dismiss, true)
    }
  }, [])
  useEffect(() => {
    if (disabled && open) close(false)
  }, [disabled, open])
  function keys(e) {
    const i = options.indexOf(e.target.closest('[role=option]')?.dataset.value)
    if (e.key === 'Tab') {
      close()
      return
    }
    if (['Enter', ' '].includes(e.key)) {
      e.stopPropagation()
      return
    }
    if (e.key === 'Escape') close()
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') focusAt(i + (e.key === 'ArrowDown' ? 1 : -1))
    else if (e.key === 'Home' || e.key === 'End') focusAt(e.key === 'Home' ? 0 : -1)
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      for (let n = 1; n <= options.length; n++) {
        const j = (i + n) % options.length
        if (options[j].toLowerCase().startsWith(e.key.toLowerCase())) {
          focusAt(j)
          break
        }
      }
    } else return
    e.preventDefault()
    e.stopPropagation()
  }
  return h(
    'div',
    { className: 'picker method-picker' },
    h(
      'button',
      {
        type: 'button',
        className: 'pick',
        ref: trigger,
        disabled,
        'aria-label': caption + ': ' + value,
        'aria-haspopup': 'listbox',
        'aria-expanded': open,
        title: caption,
        onPointerDown: () => {
          wasOpen.current = menu.current.matches(':popover-open')
        },
        onClick: (e) => {
          if ((e.detail > 0 && wasOpen.current) || menu.current.matches(':popover-open')) close()
          else show()
          wasOpen.current = false
        },
        onKeyDown: (e) => {
          if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
            e.preventDefault()
            show()
          } else if (e.key === 'Enter') e.stopPropagation()
        },
      },
      h('span', { 'data-verb': value }, value),
      arrow('M5 8l5 5 5-5'),
    ),
    h(
      'div',
      {
        popover: 'auto',
        ref: menu,
        role: 'listbox',
        'aria-label': caption,
        className: 'picker-list',
        onKeyDown: keys,
      },
      options.map((k) =>
        h(
          'button',
          {
            key: k,
            'data-value': k,
            role: 'option',
            tabIndex: -1,
            type: 'button',
            'aria-selected': k === value,
            onClick: () => {
              close()
              if (k !== value && !disabled) onChange(k)
            },
          },
          h('span', { 'data-verb': k }, k),
          k === value && arrow('M4 10l4 4 8-8', 16),
        ),
      ),
    ),
  )
}

export { BodyFormats, Picker }
