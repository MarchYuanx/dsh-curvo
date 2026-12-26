import { createElement as h, useState, useRef, useMemo, useEffect, useLayoutEffect } from 'react'
import {
  indexJson,
  visibleRows,
  jsonTokens,
  findJson,
  findLine,
  findStep,
  findWindow,
  findRanges,
} from './json.js'
import { action, glyphs } from './controls.js'
import { Menu, symbol } from './RequestTabs.js'
import { copyText, inspectRow } from './inspector.js'
import { fieldRows } from './navigation.js'
import { nodeContent } from './share.js'

function RowCopy({ model, i, copy, t, openMenu, active, navigate }) {
  const [done, setDone] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const label = t(done ? 'copiedValue' : 'inspectValue')
  return h(
    'button',
    {
      className: 'node-copy' + (done ? ' copied' : ''),
      tabIndex: active ? 0 : -1,
      'data-field': i,
      'aria-keyshortcuts': 'Shift+F10',
      type: 'button',
      title: label,
      'aria-label': `${label} · ${i + 1}`,
      onKeyDown: (e) => {
        if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) openMenu(e, i)
        else navigate(e, i)
      },
      onClick: async (e) => {
        const button = e.currentTarget
        if ((await copy(copyText(model, i))) && button.isConnected) {
          clearTimeout(timer.current)
          setDone(true)
          timer.current = setTimeout(() => setDone(false), 2000)
        }
      },
    },
    symbol(done ? 'M5 12l4 4L19 6' : glyphs.copy, 14),
  )
}
function highlight(line, ranges = []) {
  let at = 0,
    r = 0
  return jsonTokens(line).map(([kind, v], i) => {
    const start = at,
      end = (at += v.length),
      parts = []
    let from = start
    while (r < ranges.length && ranges[r].start < end) {
      const hit = ranges[r],
        left = Math.max(start, hit.start),
        right = Math.min(end, hit.end)
      if (from < left) parts.push(line.slice(from, left))
      parts.push(
        h('mark', { key: left, className: hit.current ? 'current' : '' }, line.slice(left, right)),
      )
      from = right
      if (hit.end > end) break
      r++
    }
    if (from < end) parts.push(line.slice(from, end))
    return kind ? h('span', { className: 'tok-' + kind, key: i }, parts) : parts
  })
}
function JsonView({ pretty, t, wrap, toolbar, ui, copy, busy, share }) {
  const model = useMemo(() => indexJson(pretty), [pretty])
  const [menu, setMenu] = useState(null)
  useLayoutEffect(() => {
    if (busy) setMenu(null)
  }, [busy])
  function openMenu(e, i) {
    const el = e.currentTarget
    if (busy || el.ownerDocument.getSelection()?.isCollapsed === false) return
    e.preventDefault()
    e.stopPropagation()
    const rect = el.getBoundingClientRect(),
      pointer = e.type === 'contextmenu' && (e.clientX || e.clientY)
    setMenu({
      i,
      x: pointer ? e.clientX : rect.left,
      y: pointer ? e.clientY : rect.bottom,
      above: pointer ? e.clientY : rect.top,
      trigger: e.type === 'keydown' ? el : tree.current,
    })
  }
  function closeMenu(restore) {
    if (restore) menu?.trigger.focus({ preventScroll: true })
    setMenu(null)
  }
  function renderMenu() {
    if (!menu || busy) return null
    const kinds = inspectRow(model, menu.i).key ? ['Value', 'Key', 'Pair', 'Path'] : ['Value', 'Path']
    return h(
      Menu,
      { key: 'inspect', anchor: menu, label: t('copy'), dismiss: closeMenu, dismissOnScroll: false },
      kinds.map((kind) =>
        h(
          'button',
          {
            type: 'button',
            key: kind,
            role: 'menuitem',
            tabIndex: -1,
            className: kind === 'Path' ? 'rt-separate' : '',
            onClick: () => {
              closeMenu(true)
              copy(copyText(model, menu.i, kind.toLowerCase()), 'copied' + kind)
            },
          },
          t('inspect' + kind),
        ),
      ),
      share &&
        h(
          'button',
          {
            type: 'button',
            role: 'menuitem',
            tabIndex: -1,
            className: 'rt-separate',
            onClick: () => {
              closeMenu(true)
              share(nodeContent(model, menu.i))
            },
          },
          symbol(glyphs.share, 15),
          t('share'),
        ),
    )
  }
  const initial = useRef(ui?.json).current
  const [closed, setClosed] = useState(() => initial?.closed ?? new Set()),
    [limit, setLimit] = useState(initial?.limit ?? 600)
  const [searching, setSearching] = useState(initial?.searching ?? false),
    [term, setTerm] = useState(initial?.term ?? ''),
    [index, setIndex] = useState(initial?.index ?? 0)
  const [earlier, setEarlier] = useState(initial?.earlier ?? 0),
    [extra, setExtra] = useState(initial?.extra ?? 0)
  const tree = useRef(),
    input = useRef(),
    findButton = useRef()
  const debounce = useRef(),
    composing = useRef(false),
    focusSearch = useRef(false)
  // Store only the reading position, never a second copy of the response or its index.
  useLayoutEffect(() => {
    if (ui) ui.json = { closed, limit, searching, term, index, earlier, extra }
  }, [ui, closed, limit, searching, term, index, earlier, extra])
  useLayoutEffect(() => {
    const box = tree.current
    if (!ui) return
    if (initial) {
      box.scrollTop = initial.top ?? 0
      box.scrollLeft = initial.left ?? 0
    }
    return () => {
      const saved = ui.json
      if (!saved) return
      saved.top = box.scrollTop
      saved.left = box.scrollLeft
      // A tab switch can happen before the search debounce fires.
      const typed = input.current?.value
      if (saved.searching && typed !== undefined && typed !== saved.term) {
        Object.assign(saved, { term: typed, index: 0, earlier: 0, extra: 0, locate: true })
      }
    }
  }, [ui, initial])
  useEffect(() => () => clearTimeout(debounce.current), [])
  function openSearch() {
    focusSearch.current = !input.current
    setSearching(true)
    input.current?.focus()
    input.current?.select()
  }
  useLayoutEffect(() => {
    if (searching && focusSearch.current) input.current?.focus()
    focusSearch.current = false
  }, [searching])
  function commit(value) {
    clearTimeout(debounce.current)
    setTerm(value)
    setIndex(0)
    setEarlier(0)
    setExtra(0)
  }
  function schedule(value) {
    clearTimeout(debounce.current)
    if (composing.current) return
    if (!value) return commit('')
    debounce.current = setTimeout(() => commit(value), 260)
  }
  const search = useMemo(() => findJson(model, term), [model, term])
  const total = search?.total || 0,
    line = findLine(search, index)
  const first = Math.max(0, findWindow(line, model.lines.length) - earlier)
  // Temporarily expand the full search view, keeping the user's folds for Esc.
  const { rows, more } = visibleRows(
    model,
    search ? new Set() : closed,
    search ? 600 + extra + earlier : limit,
    first,
  )
  function dismiss() {
    composing.current = false
    commit('')
    setSearching(false)
    findButton.current?.focus({ preventScroll: true })
  }
  function step(delta) {
    const query = input.current.value
    clearTimeout(debounce.current)
    if (query !== term) return commit(query)
    setIndex((prev) => findStep(prev, delta, total))
    setEarlier(0)
    setExtra(0)
  }
  useEffect(() => {
    const panel = tree.current.closest('.apd')
    function keydown(e) {
      if (
        e.isComposing ||
        e.defaultPrevented ||
        tree.current?.closest('[inert]') ||
        e.target.closest?.('[role="menu"]')
      )
        return
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'f') {
        e.preventDefault()
        e.stopPropagation()
        openSearch()
      } else if (e.key === 'Escape' && input.current) {
        e.preventDefault()
        e.stopPropagation()
        dismiss()
      }
    }
    panel?.addEventListener('keydown', keydown, true)
    return () => panel?.removeEventListener('keydown', keydown, true)
  }, [])
  const restored = useRef(!!initial && !initial.locate)
  useEffect(() => {
    if (restored.current) {
      restored.current = false
      return
    }
    if (line < 0) return
    const box = tree.current,
      mark = box.querySelector('mark.current')
    if (!mark) return
    const rect = mark.getBoundingClientRect(),
      pane = box.getBoundingClientRect()
    box.scrollTop += rect.top - pane.top - (box.clientHeight - rect.height) / 2
    if (!wrap) box.scrollLeft += rect.left - pane.left - box.clientWidth / 2
  }, [line, index, search, wrap, earlier])
  function toggle(i) {
    const next = new Set(closed)
    if (next.has(i)) next.delete(i)
    else next.add(i)
    setClosed(next)
  }
  const [field, setField] = useState(null)
  const nav = fieldRows(model, rows, field)
  function navigate(e, i) {
    if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      if (search || !model.ends.has(i)) return
      e.preventDefault()
      if (closed.has(i) === (e.key === 'ArrowRight')) toggle(i)
      return
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const next = nav.next(i, e.key === 'ArrowDown' ? 1 : -1)
    setField(next)
    tree.current.querySelector(`[data-field="${next}"]`)?.focus()
  }
  let remaining = 2048
  const render = ({ i, folded, end }) => {
    const ranges = findRanges(model.lines[i], search, i, index, i === line ? 256 : remaining)
    if (i !== line) remaining -= ranges.length
    const title = t(folded ? 'open' : 'fold') + ' · ' + (i + 1)
    const selectable = !/^\s*[}\]]/.test(model.lines[i])
    return h(
      'div',
      {
        className: 'jrow' + (menu?.i === i ? ' inspecting' : ''),
        key: i,
        onContextMenu: selectable ? (e) => openMenu(e, i) : undefined,
      },
      h('span', { 'aria-hidden': true, className: 'ln' }, i + 1),
      end !== undefined
        ? h(
            'button',
            {
              type: 'button',
              className: 'arrow',
              tabIndex: -1,
              disabled: !!search,
              'aria-label': title,
              title,
              'aria-expanded': !folded,
              onClick: () => toggle(i),
            },
            folded ? '▸' : '▾',
          )
        : h('span'),
      h(
        'span',
        { className: 'code' },
        highlight(model.lines[i], ranges),
        folded &&
          h(
            'button',
            { type: 'button', className: 'ellipsis', tabIndex: -1, title, onClick: () => toggle(i) },
            '… ' + (end - i - 1) + ' L',
          ),
        folded && model.lines[end].trim(),
      ),
      selectable && h(RowCopy, { model, i, t, copy, openMenu, active: nav.active === i, navigate }),
    )
  }
  return [
    toolbar(
      action(t, 'findJson', () => (searching ? dismiss() : openSearch()), {
        ref: findButton,
        'aria-pressed': searching,
        title: '⌘ / Ctrl + F',
      }),
      action(
        t,
        'foldAll',
        () => setClosed(new Set([...model.ends.keys()].filter((i) => i !== 0 || model.ends.size === 1))),
        { disabled: !!search },
      ),
      action(t, 'openAll', () => setClosed(new Set()), { disabled: !!search }),
    ),
    h(
      'div',
      { key: 'viewport', className: 'json-viewport' },
      searching &&
        h(
          'div',
          { key: 'find', className: 'json-find', role: 'search' },
          h('input', {
            ref: input,
            defaultValue: term,
            autoComplete: 'off',
            spellCheck: false,
            'aria-label': t('findJson'),
            placeholder: t('findJson'),
            onChange: (e) => schedule(e.target.value),
            onCompositionStart: () => {
              composing.current = true
              clearTimeout(debounce.current)
            },
            onCompositionEnd: (e) => {
              composing.current = false
              schedule(e.currentTarget.value)
            },
            onKeyDown: (e) => {
              if (e.key === 'Enter') {
                e.stopPropagation()
                if (!e.nativeEvent.isComposing) {
                  e.preventDefault()
                  step(e.shiftKey ? -1 : 1)
                }
              }
            },
          }),
          h(
            'small',
            { role: 'status' },
            total ? `${index + 1} / ${total}` : term ? t('findNone') : '0 / 0',
          ),
          action(t, 'findPrev', () => step(-1), { disabled: !total, title: 'Shift + Enter' }),
          action(t, 'findNext', () => step(1), { disabled: !total, title: 'Enter' }),
          action(t, 'findClose', dismiss, { title: 'Esc' }),
        ),
      h(
        'div',
        {
          key: 'tree',
          ref: tree,
          className: 'scroll tree' + (wrap ? '' : ' nowrap'),
          tabIndex: nav.active === undefined ? 0 : -1,
        },
        first > 0 &&
          h(
            'button',
            {
              type: 'button',
              className: 'add',
              onClick: () => setEarlier(earlier + Math.min(first, 600)),
            },
            t('findEarlier'),
          ),
        h('div', { className: 'listing' }, rows.map(render)),
        renderMenu(),
        more &&
          h(
            'button',
            {
              type: 'button',
              className: 'add',
              onClick: () => (search ? setExtra(extra + 600) : setLimit(limit + 600)),
            },
            t('more'),
          ),
      ),
    ),
  ]
}

export { JsonView }
