import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/client/RequestTabs.js', import.meta.url), 'utf8')
test('JSON opts out of scroll dismissal without changing the tab dropdown default', () => {
  const view = readFileSync(new URL('../src/client/JsonView.js', import.meta.url), 'utf8')
  assert.ok(source.includes("if (dismissOnScroll) win.addEventListener('scroll'"))
  assert.ok(view.includes('dismissOnScroll: false'))
})
test('context menus stay open during pointer movement and dismiss on outside press', () => {
  assert.match(source, /popover:\s*'manual'/)
  assert.match(source, /addEventListener\('pointerdown',\s*pointerDown,\s*true\)/)
  assert.match(source, /if\s*\(!el\.contains\(e\.target\)\)\s*hide\(\)/)
  assert.doesNotMatch(source, /addEventListener\('pointermove'/)
})
test('copy confirmation remains visible long enough to notice', () => {
  const src = readFileSync(new URL('../src/client/JsonView.js', import.meta.url), 'utf8')
  assert.match(src, /setTimeout\(\(\)\s*=>\s*setDone\(false\),\s*2000\)/)
})
