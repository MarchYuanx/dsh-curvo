import { parse, isManaged } from '../shared/curl.js'
const sensitive = (k) =>
  /authorization|cookie|token|api[-_]?key|secret|password|credential|session|signature|authentication/i.test(
    k,
  )
const enabled = (row) => row[2] !== false
const isType = ([k]) => k.trim().toLowerCase() === 'content-type'
const types = {
  json: 'application/json',
  plain: 'text/plain',
  xml: 'application/xml',
  html: 'text/html',
  formData: 'application/x-www-form-urlencoded',
}
function typeOf(headers) {
  const row = headers.find((r) => enabled(r) && isType(r))
  if (!row) return headers.some(isType) ? 'noType' : 'autoType'
  const mime = row[1].split(';')[0].trim().toLowerCase()
  if (mime.endsWith('+json')) return 'json'
  if (mime.endsWith('+xml') || mime === 'text/xml') return 'xml'
  return Object.keys(types).find((k) => types[k] === mime) || 'customType'
}
function typedHeaders(rows, type) {
  const rest = rows.filter((r) => !isType(r))
  if (type === 'noType') return [...rest, ['Content-Type', rows.find(isType)?.[1] || '', false]]
  return types[type] ? [...rest, ['Content-Type', types[type]]] : rest
}
// Preserve original escapes and bare keys without changing the tuple API.
const rawPairs = new WeakMap()
function copyPair(source, target) {
  if (rawPairs.has(source)) rawPairs.set(target, rawPairs.get(source))
  return target
}
function inactiveRows(rows) {
  return rows.flatMap((row, i) => (enabled(row) ? [] : [[i, row[0], row[1], rawPairs.get(row)]]))
}
function restoreRows(rows, saved = []) {
  for (const [i, k, v, raw] of saved)
    if (Number.isInteger(i) && typeof k === 'string' && typeof v === 'string') {
      const row = [k, v, false]
      if (typeof raw === 'string' && !/[&#]/.test(raw)) rawPairs.set(row, raw)
      rows.splice(i, 0, row)
    }
}
function decodePair(raw) {
  const entries = new URLSearchParams('x=&' + raw).entries()
  entries.next()
  return entries.next().value || ['', '']
}
function pairs(url) {
  const base = url.split('#')[0],
    i = base.indexOf('?')
  if (i < 0 || i === base.length - 1) return []
  return base
    .slice(i + 1)
    .split('&')
    .map((raw) => {
      const row = decodePair(raw)
      rawPairs.set(row, raw)
      return row
    })
}
function withParams(url, params) {
  const hash = url.indexOf('#'),
    suffix = hash < 0 ? '' : url.slice(hash)
  const parts = []
  for (const row of params) {
    if (!enabled(row)) continue
    const [k, v] = row,
      raw = rawPairs.get(row)
    if (raw === undefined && !k && !v) continue
    if (raw !== undefined) {
      const [key, value] = decodePair(raw),
        eq = raw.indexOf('=')
      if (key === k && value === v) {
        parts.push(raw)
        continue
      }
      const name = key === k ? raw.split('=', 1)[0] : encodeURIComponent(k)
      if (eq < 0 && !v) {
        parts.push(name)
        continue
      }
      parts.push(name + '=' + (value === v ? raw.slice(eq + 1) : encodeURIComponent(v)))
    } else parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(v))
  }
  return url.split(/[?#]/)[0] + (parts.length ? '?' + parts.join('&') : '') + suffix
}
function decode(text) {
  const blank = { method: 'GET', url: '', query: [], headers: [], body: '' }
  if (!text.trim()) return blank
  try {
    const r = parse(text),
      url = r.url.href
    return {
      method: r.method,
      url,
      query: pairs(url),
      headers: [...r.headers, ...r.managed, ...(r.suppressType ? [['Content-Type', '', false]] : [])],
      body: r.body ?? '',
      explicit: r.body === '',
      follow: r.follow,
    }
  } catch (e) {
    return { ...blank, issue: e.desk || 'syntax' }
  }
}
const quote = (s) => "'" + s.replaceAll("'", "'\\''") + "'"
function encode(f) {
  const lines = ['curl ' + (f.follow ? '-L ' : '') + '-X ' + f.method + ' ' + quote(f.url)]
  for (const [k, v] of f.headers.filter(enabled)) if (k || v) lines.push('-H ' + quote(k + ': ' + v))
  if (typeOf(f.headers) === 'noType' && (f.body || f.explicit)) lines.push("-H 'Content-Type:'")
  if (f.body || f.explicit) lines.push('--data-raw ' + quote(f.body))
  return lines.join(' \\\n  ')
}
function headerText(rows, masked) {
  return rows
    .filter((r) => enabled(r) && r[0].trim() && !isManaged(r[0]))
    .map(([k, v]) => `${k.trim()}: ${masked && sensitive(k) ? '••••••' : v}`)
    .join('\n')
}

export {
  sensitive,
  enabled,
  isType,
  types,
  typeOf,
  typedHeaders,
  copyPair,
  inactiveRows,
  restoreRows,
  pairs,
  withParams,
  decode,
  encode,
  headerText,
}
