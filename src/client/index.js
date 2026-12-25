import { createElement as h } from 'react'
import { Panel } from './Panel.js'
import { Icon } from './controls.js'
import { messages } from './messages.js'
import { latest } from './store.js'
const id = 'curvo'
export default {
  inject: ['slots', 'locale'],
  apply(ctx) {
    for (const [i, lang] of ['zh', 'en'].entries())
      ctx.effect(() =>
        ctx.locale.register(
          id,
          lang,
          Object.fromEntries(Object.entries(messages).map(([k, v]) => [k, v[i]])),
        ),
      )
    const t = ctx.locale.bind(id),
      store = latest(() => window.localStorage)
    ctx.effect(() => {
      window.addEventListener('pagehide', store.flush)
      return () => {
        window.removeEventListener('pagehide', store.flush)
        store.dispose()
      }
    })
    ctx.slots.inject('sidebar.panellist', () =>
      ctx.slots.register({ name: 'sidebar.panellist', id, order: 29, label: () => t('title') }, Icon),
    )
    ctx.slots.inject('main', () =>
      ctx.slots.register({ name: 'main', key: id }, (props) => h(Panel, { ...props, t, store, ctx })),
    )
  },
}
