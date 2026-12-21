import {existsSync, readFileSync} from 'node:fs'
import {join} from 'node:path'

import postcss, {type AtRule, type Node, type Root, type Rule} from 'postcss'
import {describe, expect, it} from 'vitest'

import {selfPackageRoot} from '../selfPackage.js'
import {scopeStylesheet} from './css.js'
import {createVendorConfig} from './options.js'

const FIXTURE = `
@layer sui;
@layer sui.global{:where(:root){color-scheme:light dark}:where(html){-webkit-text-size-adjust:100%}:where(body){background:var(--sui-black)}:where([class*=sui-]){margin:0}}
@layer sui.global{@font-face{font-family:Inter;src:url(inter.woff2)}}
:root{--sui-gap:4px;--sui-spin-duration:1s}
.sui-p1{padding:var(--sui-gap)}
@media (min-width:600px){.sui-p1-bp-1{padding:var(--sui-gap)}}
.sui-Spinner-abc123{animation:sui-spin var(--sui-spin-duration) linear infinite}
@keyframes sui-spin{0%{rotate:0deg}to{rotate:1turn}}
.sui-placement-left{position-try-fallbacks:--sui-left-center,flip-inline}
@position-try --sui-left-center{left:anchor(left)}
@supports (align-self:anchor-center){@position-try --sui-left-center{align-self:anchor-center}.sui-anchored{align-self:anchor-center}}
@starting-style{.sui-Popover-abc123:popover-open{opacity:0}}
/*# ${'sourceMappingURL'}=styles.css.map */
`

function styleRules(root: Root): Rule[] {
  const rules: Rule[] = []
  root.walkRules((rule) => {
    if (!ancestorAtRules(rule).some((atRule) => atRule.name.endsWith('keyframes'))) rules.push(rule)
  })
  return rules
}

function ancestorAtRules(node: Node): AtRule[] {
  const atRules: AtRule[] = []
  for (let parent: Node | undefined = node.parent; parent; parent = parent.parent) {
    if (parent.type === 'atrule') atRules.push(parent as AtRule)
  }
  return atRules
}

function scopeOf(rule: Rule): string | undefined {
  return ancestorAtRules(rule).find((atRule) => atRule.name === 'scope')?.params
}

function tokens(root: Root, selector: string): Map<string, string> {
  const declared = new Map<string, string>()
  root.walkDecls(/^--/, (decl) => {
    if ((decl.parent as Rule).selector === selector) declared.set(decl.prop, decl.value)
  })
  return declared
}

function atRuleNames(root: Root, name: string): string[] {
  const names: string[] = []
  root.walkAtRules(name, (atRule) => {
    names.push(atRule.params)
  })
  return names
}

describe('scopeStylesheet', () => {
  const config = createVendorConfig('.ui5-app')
  const {css, globalNames, report} = scopeStylesheet(FIXTURE, config)
  const root = postcss.parse(css)
  const expectedScope = `(.ui5-app, ${config.portalSelector})`

  it('puts every style rule inside @scope for the wrapper and portal selectors', () => {
    const rules = styleRules(root)
    expect(rules.length).toBeGreaterThan(0)
    for (const rule of rules) expect(scopeOf(rule)).toBe(expectedScope)
  })

  it('moves :root tokens and html/body rules onto the wrapper, excluding body rules from the portal host', () => {
    const selectors = styleRules(root).map((rule) => rule.selector)
    expect(selectors.join('\n')).not.toMatch(/:root|\bhtml\b|\bbody\b/)
    expect(selectors).toEqual(
      expect.arrayContaining([
        ':scope',
        ':where(:scope)',
        `:where(:scope:not(${config.portalSelector}))`,
        ':where([class*=sui-])',
      ]),
    )
    expect(tokens(root, ':scope')).toEqual(
      new Map([
        ['--sui-gap', '4px'],
        ['--sui-spin-duration', '1s'],
      ]),
    )
    expect(report.rootSelectors).toBe(4)
  })

  it('keeps at-rules that cannot be scoped at their level, scoping the rules around them', () => {
    expect(css).toContain(`@layer sui;\n@layer sui.global {\n  @scope ${expectedScope} {`)
    const fontFace = root.nodes.find(
      (node) => node.type === 'atrule' && node.toString().includes('@font-face'),
    ) as AtRule
    expect(fontFace.name).toBe('layer')
    expect(fontFace.first?.type === 'atrule' && fontFace.first.name).toBe('font-face')

    const supports = root.nodes.find(
      (node) => node.type === 'atrule' && node.name === 'supports',
    ) as AtRule
    expect(supports.nodes!.map((node) => (node as AtRule).name)).toEqual(['position-try', 'scope'])

    const startingStyle = styleRules(root).find((rule) => rule.selector.includes('popover-open'))!
    expect(ancestorAtRules(startingStyle).map((atRule) => atRule.name)).toEqual([
      'starting-style',
      'scope',
    ])
  })

  it('suffixes @keyframes and @position-try names, and their references, with the scope hash', () => {
    const suffix = `-${config.hash}`
    expect(atRuleNames(root, 'keyframes')).toEqual([`sui-spin${suffix}`])
    expect(atRuleNames(root, 'position-try')).toEqual([
      `--sui-left-center${suffix}`,
      `--sui-left-center${suffix}`,
    ])
    expect(css).toContain(`animation: sui-spin${suffix} var(--sui-spin-duration) linear infinite`)
    expect(css).toContain(`position-try-fallbacks: --sui-left-center${suffix},flip-inline`)
    expect([...globalNames]).toEqual([
      ['sui-spin', `sui-spin${suffix}`],
      ['--sui-left-center', `--sui-left-center${suffix}`],
    ])
  })

  it('leaves @font-face as is and drops the source map comment', () => {
    expect(css).toContain('font-family: Inter')
    expect(report.fontFaces).toBe(1)
    expect(css).not.toContain('sourceMappingURL')
  })

  it('renames every upstream name when given a prefix', () => {
    const prefixedConfig = createVendorConfig('[data-ui5="a"]', 'ui5a')
    const prefixed = scopeStylesheet(FIXTURE, prefixedConfig)
    expect(prefixed.css).not.toMatch(/sui/)
    expect(prefixed.globalNames.size).toBe(0)
    expect(prefixed.css).toContain('@layer ui5a;')
    expect(prefixed.css).toContain('@layer ui5a.global {')
    expect(prefixed.css).toContain(`@scope ([data-ui5="a"], ${prefixedConfig.portalSelector}) {`)
    expect(prefixed.css).toContain('.ui5a-p1 {\n    padding: var(--ui5a-gap);')
    expect(prefixed.css).toContain(':where([class*=ui5a-])')
    expect(prefixed.css).toContain('@keyframes ui5a-spin {')
    expect(prefixed.css).toContain('position-try-fallbacks: --ui5a-left-center,flip-inline')
  })
})

describe.runIf(existsSync(join(selfPackageRoot(), 'dist/styles.css')))(
  'scopeStylesheet on the built stylesheet',
  () => {
    const upstream = readFileSync(join(selfPackageRoot(), 'dist/styles.css'), 'utf8')
    const upstreamRoot = postcss.parse(upstream)

    it('leaves no style rule, :root token or global name outside the scope', () => {
      const config = createVendorConfig('.ui5-app')
      const root = postcss.parse(scopeStylesheet(upstream, config).css)

      const rules = styleRules(root)
      expect(rules).toHaveLength(styleRules(upstreamRoot).length)
      for (const rule of rules) {
        expect(scopeOf(rule)).toBe(`(.ui5-app, ${config.portalSelector})`)
        expect(rule.selector).not.toMatch(/:root|\bhtml\b|\bbody\b/)
      }

      for (const name of [
        ...atRuleNames(root, 'keyframes'),
        ...atRuleNames(root, 'position-try'),
      ]) {
        expect(name.endsWith(`-${config.hash}`)).toBe(true)
      }
    })

    it('keeps every upstream token declaration, now on the wrapper', () => {
      const root = postcss.parse(scopeStylesheet(upstream, createVendorConfig('.ui5-app')).css)
      const upstreamTokens = tokens(upstreamRoot, ':root')
      expect(upstreamTokens.size).toBeGreaterThan(100)
      expect(tokens(root, ':scope')).toEqual(upstreamTokens)
    })
  },
)
