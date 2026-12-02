import postcss from 'postcss'
import {expect, it} from 'vitest'

import plugin from './postcss-inter-fallback'

async function run(input: string) {
  const result = await postcss([plugin()]).process(input, {from: undefined})

  expect(result.warnings()).toHaveLength(0)

  return result.css
}

it('adds the fallback after Inter in a font family stack', async () => {
  expect(await run(`:root { --sans: Inter, -apple-system, sans-serif; }`)).toBe(
    `:root { --sans: Inter, 'Inter Fallback', -apple-system, sans-serif; }`,
  )
})

it('adds the fallback after Inter in a font shorthand', async () => {
  expect(await run(`:root { --body-1: 400 13px/1.5 Inter, -apple-system, sans-serif; }`)).toBe(
    `:root { --body-1: 400 13px/1.5 Inter, 'Inter Fallback', -apple-system, sans-serif; }`,
  )
})

it('leaves a stack that has the fallback as it is', async () => {
  const css = `:root { --sans: Inter, 'Inter Fallback', sans-serif; }`

  expect(await run(css)).toBe(css)
})

it('leaves the Inter font face and other families alone', async () => {
  const css = `@font-face { font-family: Inter; }
.a { font-family: Inter Tight, sans-serif; }
.b { font-family: ui-monospace, monospace; }`

  expect(await run(css)).toBe(css)
})
