import { createElement as h, useState, useRef, useMemo, useEffect } from 'react'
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
import { action } from './controls.js'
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
function JsonView({ pretty, t, wrap, toolbar }) {
  const model = useMemo(() => indexJson(pretty), [pretty])
  const [closed, setClosed] = useState(new Set()),
    [limit, setLimit] = useState(600)
  const [searching, setSearching] = useState(false),
    [term, setTerm] = useState(''),
    [index, setIndex] = useState(0)
  const [earlier, setEarlier] = useState(0),
    [extra, setExtra] = useState(0)
  const tree = useRef(),
    input = useRef(),
    findButton = useRef()
  const debounce = useRef(),
    composing = useRef(false)
  useEffect(() => () => clearTimeout(debounce.current), [])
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
      if (e.isComposing || e.defaultPrevented) return
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'f') {
        e.preventDefault()
        e.stopPropagation()
        setSearching(true)
        input.current?.focus()
        input.current?.select()
      } else if (e.key === 'Escape' && input.current) {
        e.preventDefault()
        e.stopPropagation()
        dismiss()
      }
    }
    panel?.addEventListener('keydown', keydown, true)
    return () => panel?.removeEventListener('keydown', keydown, true)
  }, [])
  useEffect(() => {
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
  const render = ({ i, folded, end }) => {
    const title = t(folded ? 'open' : 'fold') + ' · ' + (i + 1)
    return h(
      'div',
      { className: 'jrow', key: i },
      h('span', { 'aria-hidden': true, className: 'ln' }, i + 1),
      end !== undefined
        ? h(
            'button',
            {
              type: 'button',
              className: 'arrow',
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
        highlight(model.lines[i], findRanges(model.lines[i], search, i, index)),
        folded &&
          h(
            'button',
            { type: 'button', className: 'ellipsis', title, onClick: () => toggle(i) },
            '… ' + (end - i - 1) + ' L',
          ),
        folded && model.lines[end].trim(),
      ),
    )
  }
  return [
    toolbar(
      action(t, 'findJson', () => (searching ? dismiss() : setSearching(true)), {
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
            autoFocus: true,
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
        { key: 'tree', ref: tree, className: 'scroll tree' + (wrap ? '' : ' nowrap'), tabIndex: 0 },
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
