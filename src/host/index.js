import { parse, fail } from '../shared/curl.js'
import { timeoutSeconds } from '../shared/timeout.js'
import { draftTool } from './draftTool.js'
import { missingCredential } from '../shared/draft.js'
export { parse }
export const inject = ['webServer', 'credentials', 'tools']
export async function send(input, signal, blockedPort) {
  const { method, headers, body, follow, url, suppressType, headerRows } = parse(input)
  if (headerRows.some(missingCredential)) fail('missingCredential')
  if (blockedPort && url.port === blockedPort) fail('self')
  const start = performance.now()
  let target = url,
    response,
    opts = {
      method,
      headers,
      body: suppressType && body !== undefined ? Buffer.from(body) : body,
      signal,
      redirect: 'manual',
    }
  for (let n = 0; ; n++) {
    response = await fetch(target, opts)
    if (
      !follow ||
      ![301, 302, 303, 307, 308].includes(response.status) ||
      !response.headers.has('location')
    )
      break
    const next = new URL(response.headers.get('location'), target)
    // Do not forward arbitrary custom headers to another origin.
    if (next.origin !== url.origin || n >= 5) break
    await response.body?.cancel()
    if (
      (response.status === 303 && opts.method !== 'HEAD') ||
      ([301, 302].includes(response.status) && opts.method === 'POST')
    ) {
      headers.delete('content-type')
      opts = { ...opts, method: 'GET', body: undefined }
    }
    target = next
  }
  let bytes = 0,
    truncated = false
  const chunks = []
  if (response.body)
    for await (const chunk of response.body) {
      const left = 2097152 - bytes
      chunks.push(chunk.subarray(0, left))
      bytes += Math.min(left, chunk.length)
      if (chunk.length > left) {
        truncated = true
        break
      }
    }
  return {
    status: response.status,
    reason: response.statusText,
    ms: Math.round(performance.now() - start),
    bytes,
    truncated,
    headers: Array.from(response.headers, ([k, v]) => `${k}: ${v}`).join('\n'),
    raw: Buffer.concat(chunks).toString('utf8'),
  }
}

// One optional record per tab. The original tab keeps the v1.0 record key.
// alongside the matching draft, never in a URL or application log.
async function vault(credentials, input) {
  const { action, ref, headers, tabId = 'primary' } = JSON.parse(input)
  if (!/^[a-f0-9-]{36}$/.test(ref)) fail('access')
  if (typeof tabId !== 'string' || (tabId !== 'primary' && !/^[a-f0-9-]{36}$/.test(tabId)))
    fail('access')
  const key = tabId === 'primary' ? 'curvo/latest' : `curvo/tab-${tabId}`
  if (action === 'save') {
    if (
      !Array.isArray(headers) ||
      !headers.every((p) => Array.isArray(p) && p.length === 2 && p.every((v) => typeof v === 'string'))
    )
      fail('header')
    await credentials.modifyRecord(key, async () => ({ kind: 'grant', payload: { ref, headers } }))
    return { ok: true }
  }
  if (action === 'clear') {
    await credentials.modifyRecord(key, async (current) =>
      current?.payload?.ref === ref ? { kind: 'grant', payload: null } : undefined,
    )
    return { ok: true }
  }
  if (action !== 'load') fail('access')
  const record = await credentials.readRecord(key)
  if (record?.payload?.ref !== ref) fail('access')
  return { headers: record.payload.headers }
}

export function apply(ctx) {
  if (ctx.tools) ctx.effect(() => ctx.tools.register(draftTool))
  ctx.effect(() => {
    const stop = new AbortController()
    const dispose = ctx.webServer.register({
      kind: 'exact',
      path: '/curvo/send',
      auth: 'required',
      async handler(req, res, peer) {
        const reply = (status, data) => {
          if (res.destroyed) return
          res.writeHead(status, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
          })
          res.end(JSON.stringify(data))
        }
        const origin = new URL(ctx.webServer.getOrigin())
        // Desktop forwards local page requests without a conventional HTTP Origin.
        const source = req.headers.origin
        const local = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress)
        const allowedOrigin =
          source === origin.origin ||
          ((source === undefined || source === 'null' || source === 'file://') &&
            req.headers['sec-fetch-site'] !== 'cross-site')
        if (
          !local ||
          peer?.principal?.kind !== 'owner' ||
          req.method !== 'POST' ||
          req.headers['x-curvo'] !== 'send' ||
          !allowedOrigin
        )
          return reply(403, { error: 'access' })
        const abort = new AbortController(),
          timeout = AbortSignal.timeout(timeoutSeconds(req.headers['x-curvo-timeout']) * 1000)
        res.once('close', () => abort.abort())
        try {
          let size = 0
          const chunks = []
          for await (const chunk of req) {
            size += chunk.length
            if (size > 524288) return reply(413, { error: 'size' })
            chunks.push(chunk)
          }
          const input = Buffer.concat(chunks).toString()
          if (req.headers['x-curvo-operation'] === 'vault')
            return reply(200, await vault(ctx.credentials, input))
          reply(
            200,
            await send(input, AbortSignal.any([abort.signal, timeout, stop.signal]), origin.port),
          )
        } catch (e) {
          reply(400, {
            error: e.desk || (timeout.aborted ? 'timeout' : 'network'),
            code: String(e.cause?.code || '')
              .replace(/[^A-Z_0-9]/g, '')
              .slice(0, 48),
          })
        }
      },
    })
    return () => {
      stop.abort()
      dispose()
    }
  })
}
