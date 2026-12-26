import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse as shared } from '../src/shared/curl.js'
import { parse as bundled, apply, inject } from '../index.js'
import { messages } from '../src/client/messages.js'

test('packaged host preserves the shared parser contract', () => {
  assert.equal(typeof apply, 'function')
  assert.deepEqual(inject, ['webServer', 'credentials', 'tools'])
  for (const flags of [
    '',
    '-L -I',
    `-X PATCH --json '{"x":1}'`,
    "-H 'Connection: keep-alive' -b 'a=1'",
    "-H 'Content-Type:' -d 'test'",
    '-X DELETE',
    '-X PUT --data-raw @test',
    '-X POST -d a -d b',
  ]) {
    const input = `curl 'https://example.test/v?a=b%20c' ${flags}`
    const normalized = (fn) => {
      const r = fn(input)
      return { ...r, url: r.url.href, headers: [...r.headers] }
    }
    assert.deepEqual(normalized(bundled), normalized(shared))
  }
  for (const flags of ['-d @file', '-X GET -d a', '--invalid']) {
    for (const parse of [shared, bundled])
      assert.throws(() => parse(`curl https://example.test ${flags}`))
  }
})

test('client bundle registers a lazy factory under the manifest name', async () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  let entry
  globalThis.window = {
    __ModuleLoader__: {
      load(def) {
        entry = def
      },
    },
  }
  try {
    await import('../client.js')
    assert.equal(entry.id, pkg.name)
    assert.equal(typeof entry.factory, 'function')
    for (const [key, values] of Object.entries(messages)) {
      assert.equal(values.length, 2, key)
      assert(
        values.every((value) => typeof value === 'string' && value.trim()),
        key,
      )
    }
  } finally {
    delete globalThis.window
  }
})
