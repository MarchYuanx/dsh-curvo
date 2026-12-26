import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { menuBounds } from '../src/client/layout.js'
import { methods } from '../src/client/../shared/curl.js'
const source = readFileSync(new URL('../src/client/verbs.css', import.meta.url), 'utf8')
  .replace(/\s/g, '')
  .replace(/[\x22']/g, '')

test('menus fit narrow viewports and flip above low anchors', () => {
  const normal = menuBounds({ left: 60, top: 40, bottom: 80 }, 900, 700, false)
  assert.equal(normal.top, 86)
  assert.equal(normal.left, 60)
  const narrow = menuBounds({ left: 80, top: 410, bottom: 440 }, 320, 480, true)
  assert.equal(narrow.bottom, 76)
  assert.equal(narrow.top, 'auto')
  assert.equal(narrow.left, 10)
  assert.equal(narrow.width, 300)
})
test('each method has a distinct color', () => {
  const colors = methods.map(
    (m) => source.match(new RegExp('data-verb=' + m + '\\]\\{--verb:(#[a-fA-F0-9]{6})'))?.[1],
  )
  assert(colors.every(Boolean))
  assert.equal(new Set(colors).size, 7)
})
