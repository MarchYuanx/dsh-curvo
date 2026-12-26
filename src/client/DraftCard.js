import { createElement as h, useState, useEffect, useSyncExternalStore } from 'react'
import { cardKey, completedDrafts, prepareDraft } from '../shared/draft.js'
import { Icon, glyphs } from './controls.js'
import verbs from './verbs.css'
import css from './draft.css'

export function DraftTail({ useChat, useTheme, turn, sessionId, ctx, t, workspace }) {
  const source = useChat((s) => s.nodes.turnDataSource(turn.turn, 'tool-call'))
  const rows = useSyncExternalStore(
    (fn) => source.subscribe(fn),
    () => source.getSnapshot(),
  )
  return completedDrafts(rows).map((block) =>
    h(DraftCard, {
      key: block.callId,
      useTheme,
      block,
      sessionId,
      callId: block.callId,
      ctx,
      t,
      workspace,
    }),
  )
}

function DraftCard({ ctx, t, workspace, block, sessionId, callId, useTheme }) {
  const scheme = useTheme((s) => s.active.colorScheme)
  useSyncExternalStore(
    (fn) => ctx.locale.subscribe(fn),
    () => ctx.locale.getSnapshot(),
  )
  const [note, setNote] = useState('')
  const [copied, setCopied] = useState(0)
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(0), 2000)
    return () => clearTimeout(timer)
  }, [copied])
  let draft
  try {
    if (!block.isError && block.call && sessionId && callId)
      draft = prepareDraft(JSON.parse(block.call.argsRaw))
  } catch {
    /* An incomplete historical call must not be importable. */
  }
  if (!draft) return h('small', { role: 'status' }, t('draftInvalid'))
  async function open(e) {
    const button = e.currentTarget
    let key
    try {
      key = await cardKey(sessionId, callId)
    } catch {
      return setNote('draftInvalid')
    }
    if (!button.isConnected) return
    const error = workspace.openDraft(key, draft)
    if (error) return setNote(error)
    try {
      ctx.layout.selectPanel('curvo')
    } catch {
      setNote('draftSidebar')
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft.text)
      setNote('')
      setCopied((n) => n + 1)
    } catch {
      setCopied(0)
      setNote('draftCopyFailed')
    }
  }
  return h(
    'section',
    { className: 'curvo-draft', 'data-scheme': scheme },
    h('style', null, css + '\n' + verbs),
    h('div', { className: 'cd-head' }, h(Icon, { size: 16 }), 'Curvo', h('span', null, t('draftReady'))),
    h(
      'div',
      { className: 'cd-name' },
      h('b', { 'data-verb': draft.method }, draft.method),
      h('strong', null, draft.title || t('draftName')),
    ),
    h('div', { className: 'cd-origin' }, draft.origin + draft.path),
    h(
      'small',
      null,
      t('requestHeaders') + ' · ' + draft.headerCount,
      draft.hasBody ? '   /   ' + t('requestBody') : '',
      draft.omitted ? ' · ' + t('draftMasked') : '',
    ),
    h(
      'div',
      { className: 'cd-actions' },
      h(
        'button',
        {
          type: 'button',
          className: 'cd-copy',
          onClick: copy,
          'aria-label': t(copied ? 'copiedCurl' : 'draftCopy'),
        },
        h(
          'svg',
          {
            width: 15,
            height: 15,
            viewBox: '0 0 24 24',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: copied ? 2.4 : 1.8,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            'aria-hidden': true,
            className: copied ? 'cd-done' : undefined,
          },
          h('path', { d: copied ? glyphs.started : glyphs.copy }),
        ),
        t('draftCopy'),
      ),
      h('button', { type: 'button', onClick: open }, t('draftOpen'), ' ↗'),
    ),
    note && h('small', { role: 'status' }, t(note)),
  )
}
