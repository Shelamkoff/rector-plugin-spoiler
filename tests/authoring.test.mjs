import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createEditor } from '@shelamkoff/rector-core'
import { createSpoilerPlugin } from '@shelamkoff/rector-plugin-spoiler'

test('revealing hidden text is local to the view and does not change author history', t => {
  const { window } = new JSDOM('<main></main>', { url: 'https://example.test/', pretendToBeVisual: true })
  const holder = window.document.querySelector('main')
  const plugin = createSpoilerPlugin({ injectStyles: false })
  const block = { id: 'one', type: plugin.type, dataVersion: plugin.schema.currentVersion, data: { label: 'Reveal', content: '<b>Answer</b>' } }
  const editor = createEditor({
    holder, plugins: [plugin], injectStyles: false,
    locale: { 'plugin.spoiler.title': 'Spoiler' },
    data: { version: '2.0.0', blocks: [block] },
  })
  t.after(() => { editor.destroy(); window.close() })
  const data = () => editor.save().blocks[0].data
  const button = () => holder.querySelector('button[aria-expanded]')
  const panel = () => window.document.getElementById(button().getAttribute('aria-controls'))
  assert.equal(button().getAttribute('aria-expanded'), 'true')
  editor.setReadOnly(true)
  assert.equal(button().getAttribute('aria-expanded'), 'false')
  button().click()
  assert.equal(button().getAttribute('aria-expanded'), 'true')
  assert.equal(panel().querySelector('b').textContent, 'Answer')
  button().click()
  assert.equal(button().getAttribute('aria-expanded'), 'false')
  assert.deepEqual(data(), block.data)
  assert.equal(editor.canUndo, false)
})
