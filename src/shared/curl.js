const fail = (code) => {
  throw Object.assign(new Error(code), { desk: code })
}

// Parse words, not programs. Never pass pasted text to a shell.
function words(s) {
  const out = []
  let q = '',
    w = '',
    started = false
  for (let i = 0; i < s.length; i++) {
    const c = s[i],
      next = s[i + 1]
    if (c === '\\' && q !== "'") {
      if (next === undefined) fail('syntax')
      if (next === '\n') {
        i++
        continue
      }
      if (!q || '"\\$`'.includes(next)) {
        w += next
        i++
        started = true
        continue
      }
    }
    if (q && c === q) {
      q = ''
      continue
    }
    if (!q && (c === '"' || c === "'")) {
      q = c
      started = true
      continue
    }
    if (!q && /\s/.test(c)) {
      if (started) out.push(w)
      started = false
      w = ''
      continue
    }
    if (
      (!q && /[|;<>]/.test(c)) ||
      (q !== "'" && (c === '`' || (c === '$' && /[({_'a-zA-Z]/.test(next || ''))))
    )
      fail('syntax')
    w += c
    started = true
  }
  if (q) fail('syntax')
  if (started) out.push(w)
  return out
}

function parse(input) {
  const a = words(input.trim().replace(/\r\n/g, '\n'))
  if (a[0] !== 'curl') fail('syntax')
  let url,
    method,
    follow = false,
    json = false,
    head = false
  const headers = new Headers(),
    data = [],
    managed = []
  for (let i = 1; i < a.length; i++) {
    let k = a[i],
      inline
    if (/^--[^=]+=/.test(k)) {
      inline = k.slice(k.indexOf('=') + 1)
      k = k.split('=')[0]
    } else if (/^-[XHdbA]./.test(k)) {
      inline = k.slice(2)
      k = k.slice(0, 2)
    }
    const value = () => inline ?? a[++i] ?? fail('syntax')
    if (k === '-X' || k === '--request') method = value().toUpperCase()
    else if (k === '-H' || k === '--header') {
      const line = value(),
        n = line.indexOf(':')
      if (n < 1 || /[\r\n]/.test(line)) fail('header')
      const key = line.slice(0, n).trim().toLowerCase()
      if (isManaged(key)) {
        managed.push([key, line.slice(n + 1).trim()])
        continue
      }
      if (['expect', 'proxy-authorization'].includes(key)) fail('header')
      try {
        headers.append(key, line.slice(n + 1).trim())
      } catch {
        fail('header')
      }
    } else if (['--data', '--data-raw', '-d', '--data-binary', '--json'].includes(k)) {
      const v = value()
      if (k !== '--data-raw' && v.startsWith('@')) fail('file')
      if (k === '--json') json = true
      data.push(v)
    } else if (k === '-b' || k === '--cookie') {
      const v = value()
      if (!v.includes('=')) fail('file')
      headers.set('cookie', v)
    } else if (k === '-A' || k === '--user-agent') headers.set('user-agent', value())
    else if (k === '--location' || k === '-L') follow = true
    else if (k === '--head' || k === '-I') head = true
    else if (['--compressed', '--silent', '-s', '-sS', '-i', '--include', '--globoff', '-g'].includes(k))
      continue
    else {
      if (k.startsWith('-') && k !== '--url') fail('flag')
      if (url) fail('single')
      const raw = k === '--url' ? value() : k
      if (!/^https?:\/\//i.test(raw) || /[\s\\]/.test(raw)) fail('url')
      try {
        url = new URL(raw)
      } catch {
        fail('url')
      }
      if (url.username || url.password) fail('url')
    }
  }
  if (!url) fail('url')
  method ??= head ? 'HEAD' : data.length ? 'POST' : 'GET'
  if (!methods.includes(method) || (data.length && ['HEAD', 'GET'].includes(method))) fail('method')
  const suppressType = headers.get('content-type') === ''
  if (suppressType) headers.delete('content-type')
  else if (data.length && !headers.has('content-type'))
    headers.set('content-type', json ? 'application/json' : 'application/x-www-form-urlencoded')
  if (json && !headers.has('accept')) headers.set('accept', 'application/json')
  return {
    url,
    method,
    headers,
    managed,
    body: data.length ? data.join(json ? '' : '&') : undefined,
    follow,
    suppressType,
  }
}

function isManaged(key) {
  return [
    'host',
    'connection',
    'transfer-encoding',
    'content-length',
    'upgrade',
    'keep-alive',
    'proxy-connection',
    'te',
    'trailer',
  ].includes(key.trim().toLowerCase())
}

const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']

export { methods, parse, isManaged, fail }
