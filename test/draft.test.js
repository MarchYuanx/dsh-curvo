import { test } from 'node:test'
import assert from 'node:assert/strict'
import { prepareDraft, toolName } from '../src/shared/draft.js'
import * as drafts from '../src/shared/draft.js'
import { draftTool } from '../src/host/draftTool.js'
import { createWorkspace } from '../src/client/workspace.js'
import { parse } from '../src/shared/curl.js'
const input = {
  url: 'https://example.test/posts?q=one&q=two',
  method: 'POST',
  title: 'Draft',
  headers: [
    { key: 'X-Tag', value: 'a' },
    { key: 'X-Tag', value: 'b' },
    { key: 'Authorization', value: 'dummy' },
  ],
  body: `{"name":"O'Brien","id":9223372036854775807}`,
}
test('completed turn exposes only real successful Curvo calls, even inside a folded tool group', () => {
  const hit = {
    kind: 'tool-result',
    callId: 'curvo1',
    call: { name: toolName, argsRaw: JSON.stringify(input) },
    isError: false,
  }
  const group = { root: { name: 'run_code', subCalls: [hit, { ...hit, callId: 'err', isError: true }] } }
  assert.deepEqual(
    drafts.completedDrafts([
      group,
      { root: hit },
      { root: { ...hit, call: null } },
      { root: { phase: 'start', name: toolName } },
    ]),
    [hit],
  )
  assert.deepEqual(drafts.completedDrafts([]), [])
})
test('agent only prepares a bounded summary and editable request', async () => {
  const d = prepareDraft(input),
    r = parse(d.text)
  assert(!d.text.includes('dummy'))
  assert.equal(r.body, input.body)
  assert.equal(r.headerRows.filter(([k]) => k === 'X-Tag').length, 2)
  assert.deepEqual(r.url.searchParams.getAll('q'), ['one', 'two'])
  assert.equal(d.path, '/posts')
  assert.deepEqual(await draftTool.execute(input), {
    status: 'draft_ready',
    method: 'POST',
    origin: 'https://example.test',
    headerCount: 3,
    hasBody: true,
    omitted: 1,
  })
  for (const change of [
    { method: 'GET' },
    { url: 'file:///tmp/a' },
    { url: 'https://example.test/?token=example' },
    { body: 'a'.repeat(65537) },
    { headers: [{ key: 'bad:name', value: 'example' }] },
  ])
    assert.throws(() => prepareDraft({ ...input, ...change }))
})
test('explicit import is isolated, repeatable and respects the tab cap', async (t) => {
  const local = {
    getItem: (k) => (k === 'dsh.curvo.restore-tabs' ? '0' : null),
    setItem() {},
    removeItem() {},
  }
  const w = createWorkspace({ local, open: async () => ({ getIndex: () => null, dispose() {} }) })
  await w.ready
  t.after(() => w.dispose())
  const a = w.current()
  a.store.edit('curl https://example.test/original')
  const d = prepareDraft(input)
  w.openDraft('one', d)
  const b = w.current()
  assert.notEqual(a, b)
  assert.equal(b.store.read().text, d.text)
  assert.equal(w.read().running, 0)
  b.store.edit('curl https://example.test/edited')
  w.select(a.id)
  w.openDraft('one', d)
  assert.equal(w.current(), b)
  assert.match(b.store.read().text, /edited/)
  assert.match(a.store.read().text, /original/)
  w.close([b.id])
  w.reopen()
  w.openDraft('one', d)
  assert.equal(w.read().tabs.length, 2)
  w.close([w.current().id])
  w.openDraft('one', d)
  assert.equal(w.current().store.read().text, d.text)
  for (let i = 0; i < 8; i++) w.add()
  assert.equal(w.openDraft('two', d), 'rtLimit')
  w.openDraft('one', d)
  assert.equal(w.current().title, 'Draft')
  assert.equal(w.read().tabs.length, 10)
})
