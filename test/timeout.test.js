import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { once } from 'node:events'
import { apply } from '../src/host/index.js'
import { latest } from '../src/client/store.js'
import { timeoutSeconds } from '../src/shared/timeout.js'

test('timeout defaults to 30, persists valid seconds, rejects invalid input and resets', () => {
  const data = new Map()
  const open = () =>
    latest(() => ({
      getItem: (k) => data.get(k),
      setItem: (k, v) => data.set(k, v),
      removeItem: (k) => data.delete(k),
    }))
  const store = open()
  assert.equal(store.read().prefs.timeout, 30)
  store.configure('timeout', 90)
  for (const n of [0, 1.5, 301, NaN, undefined, true]) {
    assert.equal(timeoutSeconds(n), 30)
    store.configure('timeout', n)
  }
  assert.equal(timeoutSeconds('300'), 300)
  assert.equal(open().read().prefs.timeout, 90)
  store.reset()
  assert.equal(open().read().prefs.timeout, 30)
})

test('host stops waiting for a slow local response at 1 second', { timeout: 5000 }, async () => {
  let handler,
    dispose,
    received = false
  const origin = 'http://127.0.0.1:12345'
  const server = http.createServer((req, res) => {
    received = true
    const timer = setTimeout(() => res.end('late'), 2500)
    res.on('close', () => clearTimeout(timer))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    apply({
      effect: (f) => (dispose = f()),
      webServer: {
        getOrigin: () => origin,
        register: (r) => {
          handler = r.handler
          return () => {}
        },
      },
    })
    let reply
    const started = performance.now()
    await handler(
      {
        headers: { origin, 'x-curvo': 'send', 'x-curvo-timeout': '1' },
        method: 'POST',
        socket: { remoteAddress: '127.0.0.1' },
        async *[Symbol.asyncIterator]() {
          yield Buffer.from(`curl http://127.0.0.1:${server.address().port}/`)
        },
      },
      {
        once() {},
        writeHead() {},
        end(data) {
          reply = JSON.parse(data)
        },
      },
      { principal: { kind: 'owner' } },
    )
    assert(received)
    assert.equal(reply.error, 'timeout')
    assert(performance.now() - started >= 900)
  } finally {
    dispose?.()
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
  }
})
