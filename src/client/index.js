import { createElement as h } from 'react'
import { Panel } from './Panel.js'
import { Icon } from './controls.js'
import { messages } from './messages.js'
import { createWorkspace } from './workspace.js'
import { tabMessages } from './tabMessages.js'
import { DraftTail } from './DraftCard.js'
const id = 'curvo'
export default {
  inject: ['slots', 'locale', 'layout', 'uiSession'],
  apply(ctx) {
    for (const [i, lang] of ['zh', 'en'].entries())
      ctx.effect(() =>
        ctx.locale.register(
          id,
          lang,
          Object.fromEntries(Object.entries({ ...messages, ...tabMessages }).map(([k, v]) => [k, v[i]])),
        ),
      )
    const t = ctx.locale.bind(id),
      workspace = createWorkspace({ local: window.localStorage })
    ctx.effect(() => {
      window.addEventListener('pagehide', workspace.flush)
      return () => {
        window.removeEventListener('pagehide', workspace.flush)
        workspace.dispose()
      }
    })
    ctx.slots.inject('conversation.chat.turnTail', () =>
      ctx.slots.register(
        { name: 'conversation.chat.turnTail', id: 'curvo-drafts', order: 30 },
        (props) => h(DraftTail, { ...props, ctx, t, workspace }),
      ),
    )
    ctx.slots.inject('sidebar.panellist', () =>
      ctx.slots.register({ name: 'sidebar.panellist', id, order: 29, label: () => t('title') }, Icon),
    )
    ctx.slots.inject('main', () =>
      ctx.slots.register({ name: 'main', key: id }, (props) =>
        h(Panel, { ...props, t, workspace, ctx }),
      ),
    )
  },
}
