import { copyText, inspectRow } from './inspector.js'
import { sensitive as privateName } from './request.js'
import { methods } from '../shared/curl.js'

// Keep only a conservative display name, never the full URL or query.
export function responseSource(method, url, title = '') {
  if (!methods.includes(method)) return null
  const safe = (s) =>
    s.length <= 28 &&
    !privateName(s) &&
    !/(?:bearer|basic\s|\d{7}|[a-z0-9]{20})/i.test(s) &&
    /^[\p{L}\p{N}_ -]+$/u.test(s)
  let name = title.trim()
  if (!name || !safe(name)) {
    try {
      const segments = new URL(url).pathname.split('/').filter((x) => x && !/^(api|v\d+)$/i.test(x))
      if (!segments.length || segments.some((x) => !safe(x))) return null
      name = segments.slice(-2).join('/')
    } catch {
      return null
    }
  }
  return Object.freeze({ method, name })
}

function describe(text) {
  const value = text.trim()
  if (value[0] === '[' || value[0] === '{') {
    // Count top-level commas without losing duplicate keys or parsing numbers.
    let depth = 0,
      quoted = false,
      count = 0
    for (let i = 0; i < value.length; i++) {
      const c = value[i]
      if (quoted && c === '\\') {
        i++
        continue
      }
      if (c === '"') quoted = !quoted
      if (quoted) continue
      if (c === '[' || c === '{') depth++
      else if (c === ']' || c === '}') depth--
      else if (c === ',' && depth === 1) count++
    }
    if (!/^[\[{]\s*[\]}]/.test(value)) count++
    return value[0] === '[' ? `Array[${count}]` : `Object · ${count} ${count === 1 ? 'field' : 'fields'}`
  }
  return value[0] === '"'
    ? 'String'
    : value === 'null'
      ? 'Null'
      : /^(true|false)/.test(value)
        ? 'Boolean'
        : 'Number'
}

export function nodeContent(model, i) {
  const node = inspectRow(model, i)
  if (!node) return null
  const literal = copyText(model, i, 'literal')
  const text = node.key && !/^[\[{]/.test(literal) ? `{${node.key}: ${literal}}` : literal
  return { text, path: copyText(model, i, 'path'), json: true, literal }
}

export function snapshotQuote({ text, path = '', json = false, literal }, source = null) {
  if (!text?.trim() || text.includes('\0')) return { error: 'shareEmpty' }
  if (text.length > 65536) return { error: 'shareLarge' }
  const body = text.replace(/\r\n?/g, '\n')
  const kind = json ? 'JSON' : 'Text'
  // Omit the entire path rather than revealing private parent keys in a partial quote.
  const pathHidden =
    path.length > 160 ||
    privateName(path) ||
    /@|%40|\d(?:[ ().+-]*\d){6}|[\w-]{32,}|[\u202a-\u202e\u2066-\u2069]/i.test(path)
  const location = pathHidden || path === '$' ? '' : path
  const shape = json ? describe(literal ?? body) : 'Text'
  const label = `Curvo · ${source ? `${source.method} ${source.name}` : kind}`
  const caption = location || (shape.startsWith('Object') ? 'Object' : shape)
  const title = !source && !json ? label : `${label} · ${caption}`
  const length = Array.from(body.matchAll(/`{3,}/g)).reduce((n, m) => Math.max(n, m[0].length + 1), 3)
  const fence = '`'.repeat(length)
  const quote = `${title}\n\n${fence}${json ? 'json' : 'text'}\n${body}\n${fence}`
  const bytes = new TextEncoder().encode(quote).length
  if (bytes > 65536) return { error: 'shareLarge' }
  const sensitive =
    pathHidden || /password|authorization|cookie|token|secret|api[-_]?key|bearer\s|@/i.test(quote)
  const summary = Object.freeze({
    label: title === label ? 'Curvo ·' : `${label} ·`,
    title: title === label ? 'Curvo' : label,
    detail: shape === caption ? undefined : shape,
    body: caption,
  })
  return Object.freeze({
    body,
    path: pathHidden ? '' : path,
    pathHidden,
    json,
    quote,
    title,
    source,
    shape,
    caption,
    sensitive,
    large: bytes > 16384,
    summary,
  })
}

// Read the live session binding synchronously; never queue work for a later session.
export function addQuote(source, target, snapshot) {
  if (!target?.key || !snapshot?.quote) return 'shareUnavailable'
  try {
    const live = source.getSnapshot()
    if (live !== target || live.props?.sessionId !== target.key) return 'shareChanged'
    const session = live.hooks?.session?.getSnapshot()
    if (!session || session.removed || session.openState !== 'open' || session.sessionId !== target.key)
      return 'shareUnavailable'
    if (live.hooks?.input?.getSnapshot()?.phase !== 'plain') return 'shareBusy'
    return live.props.inputActions?.insertQuote(snapshot.quote, snapshot.summary) === true
      ? null
      : 'shareBusy'
  } catch {
    return 'shareUnavailable'
  }
}
