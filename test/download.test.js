import { test } from 'node:test'
import assert from 'node:assert/strict'
import { byteSize, exportSpec, exportName } from '../src/client/download.js'

test('size display at B, KB and MB boundaries', () => {
  assert.deepEqual([0, 1023, 1024, 1536, 1048576, 1310720, 2097152].map(byteSize), [
    '0 B',
    '1023 B',
    '1 KB',
    '1.5 KB',
    '1 MB',
    '1.25 MB',
    '2 MB',
  ])
})
test('export name uses local timestamp and excludes query and fragment', () => {
  const day = new Date(2026, 11, 25, 18, 30, 25)
  assert.equal(
    exportName('https://example.test/user/123?key=sample#id', 'pretty', 'json', day),
    'user_123_20261225_183025.json',
  )
  assert.equal(
    exportName('https://example.test/', 'headers', 'txt', day),
    'response_headers_20261225_183025.txt',
  )
})
test('no incomplete body exports; headers remain independently available', () => {
  const result = {
    headers: 'content-type: application/problem+json; charset=utf-8',
    raw: '{"id":9007199254740993}',
  }
  assert.equal(exportSpec(result, 'raw').ext, 'json')
  assert.equal(exportSpec(result, 'pretty').ext, 'json')
  assert.equal(exportSpec({ ...result, truncated: true }, 'raw').blocked, 'partial')
  assert.equal(exportSpec({ ...result, truncated: true }, 'headers').ext, 'txt')
  for (const [mime, ext] of [
    ['text/plain', 'txt'],
    ['text/csv', 'csv'],
    ['text/html', 'html'],
    ['application/xml', 'xml'],
    ['application/json', 'txt'],
  ]) {
    assert.equal(exportSpec({ headers: `Content-Type: ${mime}`, raw: 'demo' }, 'raw').ext, ext)
  }
  assert.equal(exportSpec({ headers: 'content-type: image/png', raw: 'demo' }, 'raw').blocked, 'binary')
})
