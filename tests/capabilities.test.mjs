import assert from 'node:assert/strict'
import test from 'node:test'
import { createSpoilerPlugin } from '@shelamkoff/rector-plugin-spoiler'

test('Enter in the label moves to hidden content while Shift+Enter stays in the label', () => {
  const { shortcuts } = createSpoilerPlugin().capabilities
  const enter = (fieldKey, shiftKey = false) => shortcuts.handle({ fieldKey, key: 'Enter', shiftKey })
  assert.deepEqual(enter('label'), { kind: 'focus', target: { fieldKey: 'content', offset: 'start' } })
  assert.equal(enter('label', true), null)
  assert.deepEqual(enter('content'), { kind: 'native' })
  assert.equal(enter('content', true), null)
})

test('selection across label and content keeps both residuals and no empty formatting at the edges', () => {
  const { selectionSlice } = createSpoilerPlugin().capabilities
  const data = Object.freeze({ label: 'North', content: 'South' })
  const start = { fieldKey: 'label', offset: 2 }
  const end = { fieldKey: 'content', offset: 3 }
  const context = {
    sliceField(key, { start, end }) {
      const text = data[key]
      return {
        before: text.slice(0, start) || '<i></i>', selected: text.slice(start, end),
        after: text.slice(end) || '<b></b>', length: text.length,
      }
    },
  }
  assert.deepEqual(selectionSlice.slice(data, start, end, context), {
    before: { label: 'No', content: '' },
    selected: { kind: 'rich-text', data: { text: 'rth<br>Sou' } },
    after: { label: '', content: 'th' },
  })
  assert.deepEqual(selectionSlice.slice(data, { ...start, offset: 0 }, { ...end, offset: 5 }, context), {
    before: null, selected: { kind: 'rich-text', data: { text: 'North<br>South' } }, after: null,
  })
  assert.equal(selectionSlice.slice(data, end, start, context), null)
  assert.equal(selectionSlice.slice(data, start, end, { sliceField: () => null }), null)
})
