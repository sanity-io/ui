import type {AtRule, PluginCreator, Root, Rule} from 'postcss'
import selectorParser, {type Selector} from 'postcss-selector-parser'

export interface ScopeOptions {
  selector: string
}

function isKeyframesRule(rule: Rule): boolean {
  let node = rule.parent
  while (node && node.type !== 'root') {
    if (node.type === 'atrule' && (node as AtRule).name === 'keyframes') {
      return true
    }
    node = node.parent
  }
  return false
}

function selectorText(sel: Selector): string {
  return sel.toString().trim()
}

/** `:root` or `:where(:root)` (only). */
function isRootLike(sel: Selector): boolean {
  const text = selectorText(sel)
  return text === ':root' || text === ':where(:root)'
}

/** `:where(html)` or `:where(body)` (only). */
function isHtmlBodyLike(sel: Selector): boolean {
  const text = selectorText(sel)
  return text === ':where(html)' || text === ':where(body)'
}

function transformSelectorList(selector: string, scope: string): string {
  const parts: string[] = []

  selectorParser((selectors) => {
    selectors.each((sel) => {
      if (isRootLike(sel) || isHtmlBodyLike(sel)) {
        parts.push(scope)
      } else {
        parts.push(`${scope} ${selectorText(sel)}`)
      }
    })
  }).processSync(selector)

  return parts.join(', ')
}

const creator: PluginCreator<ScopeOptions> = (options) => {
  const scopeSelector = options?.selector?.trim()
  if (!scopeSelector) {
    throw new Error('postcss-sui-scope: `selector` is required')
  }

  return {
    postcssPlugin: 'postcss-sui-scope',
    Once(root: Root) {
      root.walkRules((rule) => {
        if (isKeyframesRule(rule)) {
          return
        }

        const next = transformSelectorList(rule.selector, scopeSelector)
        if (next !== rule.selector) {
          rule.selector = next
        }
      })
    },
  }
}

creator.postcss = true

/** PostCSS plugin — scope Sanity UI CSS under a wrapper selector. */
export function scope(options: ScopeOptions): ReturnType<PluginCreator<ScopeOptions>> {
  return creator(options)
}

export default creator
