import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const css = readFileSync(new URL('../src/client/main.css', import.meta.url), 'utf8')
const tabs = readFileSync(new URL('../src/client/tabs.css', import.meta.url), 'utf8')

test('switching between an empty and a populated request keeps workspace chrome stable', () => {
  assert.match(tabs, /\.request-tabs\s*\{[^}]*height:\s*32px/)
  assert.match(css, /\.apd article > header\s*\{[^}]*height:\s*30px/)
  assert.match(css, /\.apd article > header \.sample-button\s*\{[^}]*height:\s*30px/)
  assert.match(css, /\.apd article > header,\s*\.apd article > footer\s*\{[^}]*flex-wrap:\s*nowrap/)
})
