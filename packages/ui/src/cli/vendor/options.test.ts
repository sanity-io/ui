import {describe, expect, it} from 'vitest'

import {
  createVendorConfig,
  hasUpstreamPrefix,
  parsePrefix,
  parseScope,
  replaceUpstreamPrefix,
} from './options.js'

describe('parseScope', () => {
  it('accepts classes and attributes on one element and normalizes them', () => {
    expect(parseScope(' .ui5-app ')).toEqual({
      selector: '.ui5-app',
      classes: ['ui5-app'],
      attributes: [],
    })
    expect(parseScope(`[data-ui5='studio'].app.shell`)).toEqual({
      selector: '.app.shell[data-ui5="studio"]',
      classes: ['app', 'shell'],
      attributes: [{name: 'data-ui5', value: 'studio'}],
    })
    expect(parseScope('[data-ui5]').selector).toBe('[data-ui5]')
  })

  it.each([
    ['', /needs a selector/],
    ['.a, .b', /single selector/],
    ['.a .b', /"\s" is not supported/],
    ['main.app', /"main" is not supported/],
    ['#app', /"#app" is not supported/],
    ['.app:hover', /":hover" is not supported/],
    ['[data-x~="a"]', /is not supported/],
    ['[data-x="a b"]', /is not supported/],
    ['[data-x="a" i]', /is not supported/],
  ])('rejects %j', (scope, message) => {
    expect(() => parseScope(scope)).toThrow(message)
  })
})

describe('parsePrefix', () => {
  it('accepts lowercase dashed identifiers', () => {
    expect(parsePrefix(undefined)).toBeNull()
    expect(parsePrefix('ui5')).toBe('ui5')
    expect(parsePrefix('studio-ui')).toBe('studio-ui')
  })

  it.each(['', 'Ui', '5ui', 'ui-', 'ui--x', 'u_i', 'sui'])('rejects %j', (prefix) => {
    expect(() => parsePrefix(prefix)).toThrow(/--prefix/)
  })
})

describe('createVendorConfig', () => {
  it('derives a stable hash that differs per scope and prefix', () => {
    const a = createVendorConfig('.a')
    expect(createVendorConfig('.a').hash).toBe(a.hash)
    expect(a.hash).toMatch(/^[0-9a-f]{6}$/)
    expect(createVendorConfig('.b').hash).not.toBe(a.hash)
    expect(createVendorConfig('.a', 'p').hash).not.toBe(a.hash)
  })
})

describe('replaceUpstreamPrefix', () => {
  it('renames class names, custom properties and dynamic class templates', () => {
    expect(
      replaceUpstreamPrefix(
        '.sui-Button-abc123 [class*=sui-] var(--sui-gap) `sui-${name}` "--sui-anchor-"',
        'p',
      ),
    ).toBe('.p-Button-abc123 [class*=p-] var(--p-gap) `p-${name}` "--p-anchor-"')
  })

  it('leaves names that only contain the prefix alone', () => {
    const text = 'data-sui-x issui-y sui sui_z --interest-delay'
    expect(replaceUpstreamPrefix(text, 'p')).toBe(text)
    expect(hasUpstreamPrefix(text)).toBe(false)
    expect(hasUpstreamPrefix('a sui-b')).toBe(true)
  })
})
