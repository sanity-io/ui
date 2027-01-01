import postcss from 'postcss'
import {describe, expect, it} from 'vitest'

import {scope} from './css/scope.js'

const SCOPE = '#sanity-embed'

async function run(css: string) {
  const result = await postcss([scope({selector: SCOPE})]).process(css, {from: undefined})
  return result.css
}

describe('postcss-sui-scope', () => {
  it('scopes selectors for embed CSS', async () => {
    expect(await run(':root{--a:1}')).toBe(`${SCOPE}{--a:1}`)

    expect(await run(':where(:root){color-scheme:light dark}')).toContain(
      `${SCOPE}{color-scheme:light dark}`,
    )

    const htmlBody = await run(
      ':where(html){-webkit-text-size-adjust:100%}:where(body){background:red}',
    )
    expect(htmlBody).toContain(`${SCOPE}{-webkit-text-size-adjust:100%}`)
    expect(htmlBody).toContain(`${SCOPE}{background:red}`)

    const utilities = await run('.sui-p1{padding:1px}.sui-Button-abc{color:blue}')
    expect(utilities).toContain(`${SCOPE} .sui-p1{padding:1px}`)
    expect(utilities).toContain(`${SCOPE} .sui-Button-abc{color:blue}`)

    const fontFace = await run('@font-face{font-family:Inter;src:url(x.woff2)}.sui-p1{}')
    expect(fontFace).toContain('@font-face{font-family:Inter;src:url(x.woff2)}')
    expect(fontFace).toContain(`${SCOPE} .sui-p1`)

    const keyframes = await run(
      '@keyframes sui-spin{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}',
    )
    expect(keyframes).toContain('0%{transform:rotate(0)}')
    expect(keyframes).not.toContain(`${SCOPE} 0%`)

    expect(await run('@media (min-width:600px){.sui-p1{color:red}}')).toContain(
      `@media (min-width:600px){${SCOPE} .sui-p1{color:red}}`,
    )
  })
})
