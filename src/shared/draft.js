import { methods, parse } from './curl.js'
import { encode, sensitive } from '../client/request.js'

export const toolName = 'curvo_create_request'
export const placeholder = '<REPLACE_ME>'
export function missingCredential([key, value, enabled]) {
  return enabled !== false && sensitive(key) && value.includes(placeholder)
}
export async function cardKey(sessionId, callId) {
  const bytes = new TextEncoder().encode(JSON.stringify([sessionId, callId]))
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}
export function completedDrafts(rows) {
  const cards = new Map()
  function visit(block) {
    if (
      block?.kind === 'tool-result' &&
      !block.isError &&
      block.call?.name === toolName &&
      block.callId
    ) {
      cards.set(block.callId, block)
    }
    for (const child of block?.subCalls ?? []) visit(child)
  }
  for (const row of rows) visit(row.root)
  return [...cards.values()]
}
const invalid = () => {
  throw Error(
    'Invalid Curvo draft. Use an absolute HTTP(S) URL, supported method and example values only.',
  )
}
export function prepareDraft(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) invalid()
  const { url, method = 'GET', headers = [], body, title = '' } = input
  if (
    typeof url !== 'string' ||
    url.length > 8192 ||
    !methods.includes(method) ||
    typeof title !== 'string' ||
    title.length > 80 ||
    /[\r\n]/.test(title)
  )
    invalid()
  if (
    !Array.isArray(headers) ||
    headers.length > 64 ||
    (body !== undefined && (typeof body !== 'string' || body.includes('\0')))
  )
    invalid()
  if (body !== undefined && ['GET', 'HEAD'].includes(method)) invalid()
  let omitted = 0
  const rows = headers.map((row) => {
    if (
      typeof row?.key !== 'string' ||
      typeof row.value !== 'string' ||
      !row.key.trim() ||
      /[:\r\n]/.test(row.key) ||
      /[\r\n\0]/.test(row.value)
    )
      invalid()
    if (sensitive(row.key)) {
      omitted++
      return [row.key.trim(), placeholder]
    }
    return [row.key.trim(), row.value]
  })
  const text = encode({ method, url, headers: rows, body, explicit: body === '' })
  if (new TextEncoder().encode(text).length > 65536) invalid()
  let parsed
  try {
    parsed = parse(text)
  } catch {
    invalid()
  }
  for (const key of parsed.url.searchParams.keys()) if (sensitive(key)) invalid()
  return {
    text,
    title: title.trim(),
    method,
    origin: parsed.url.origin,
    path: parsed.url.pathname
      .split('/')
      .map((s) => (s.length > 24 || sensitive(s) || s.includes('@') ? '…' : s))
      .join('/')
      .slice(0, 96),
    headerCount: rows.length,
    hasBody: body !== undefined,
    omitted,
  }
}
