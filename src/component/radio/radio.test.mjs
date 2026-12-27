import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'
import { createElement } from 'react'

let server
let render
let RadioGroup

before(async () => {
  server = await createServer({
    server: { middlewareMode: true, ws: false },
    optimizeDeps: { noDiscovery: true, include: [] },
  })
  const { renderToStaticMarkup } = await import('react-dom/server')
  ;({ RadioGroup } = await server.ssrLoadModule(
    '/src/component/radio/index.ts',
  ))
  render = (props) => renderToStaticMarkup(createElement(RadioGroup, props))
})

after(async () => {
  await server?.close()
})

const options = [
  { value: 'a', label: 'First', description: 'First description' },
  { value: 'b', label: 'Second', disabled: true },
]

test('controlled selection checks only the selected radio', () => {
  const first = render({ options, name: 'choice', value: 'a' })
  const second = render({ options, name: 'choice', value: 'b' })
  assert.match(first, /checked="" value="a"/)
  assert.match(second, /checked="" value="b"/)
  assert.equal((first.match(/checked=""/g) ?? []).length, 1)
  assert.equal((second.match(/checked=""/g) ?? []).length, 1)
  assert.equal((first.match(/name="choice"/g) ?? []).length, 2)
})

test('default selection, descriptions, labels and disabled options', () => {
  const html = render({
    options,
    defaultValue: 'a',
    label: 'Choice',
    orientation: 'horizontal',
    size: 'large',
  })
  assert.match(html, /<legend>Choice<\/legend>/)
  assert.match(html, /checked="" value="a"/)
  assert.match(html, /disabled=""[^>]*value="b"/)
  assert.match(html, /aria-describedby="([^"]+)"[^>]*>.*id="\1"/)
  assert.match(html, /<label for="[^"]+">First<\/label>/)
  assert.match(html, /data-orientation="horizontal"/)
  assert.match(html, /data-size="large"/)
})

test('group disabled and error state propagate to inputs', () => {
  const html = render({ options, disabled: true, status: 'error' })
  assert.match(html, /<fieldset[^>]*disabled=""/)
  assert.equal((html.match(/<input[^>]*disabled=""/g) ?? []).length, 2)
  assert.equal((html.match(/<input[^>]*aria-invalid="true"/g) ?? []).length, 2)
})
