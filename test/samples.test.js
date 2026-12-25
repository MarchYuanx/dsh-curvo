import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parse } from '../src/shared/curl.js'
import { samples } from '../src/client/samples.js'

test('the only example is an editable GET request', () => {
  assert.deepEqual(Object.keys(samples), ['get'])
  const get = parse(samples.get)
  assert.equal(get.method, 'GET')
  assert.equal(get.url.pathname, '/posts/1')
  assert.equal(get.body, undefined)
})
