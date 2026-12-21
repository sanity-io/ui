import postcss, {type AtRule, type ChildNode, type Container, type Node, type Root} from 'postcss'
import selectorParser from 'postcss-selector-parser'

import {replaceUpstreamPrefix, UPSTREAM_PREFIX, type VendorConfig} from './options.js'

/** At-rules that only group style rules, so they can sit inside `@scope`. */
const GROUPING_AT_RULES = new Set(['media', 'supports', 'container', 'starting-style'])

/** At-rules whose names share one document-wide namespace across every stylesheet. */
const GLOBAL_NAME_AT_RULES = new Set(['keyframes', 'position-try'])

const DOCUMENT_ROOT_TAGS = new Set(['html', 'body'])

export interface StylesheetReport {
  scopeBlocks: number
  /** `:root`, `html` and `body` selectors rewritten to `:scope`. */
  rootSelectors: number
  fontFaces: number
}

export interface ScopedStylesheet {
  css: string
  /** Old to new name of each `@keyframes` and `@position-try`, for rewriting references in JS. */
  globalNames: Map<string, string>
  report: StylesheetReport
}

export function scopeStylesheet(css: string, config: VendorConfig): ScopedStylesheet {
  const root = postcss.parse(css)
  const report: StylesheetReport = {scopeBlocks: 0, rootSelectors: 0, fontFaces: 0}

  root.walkComments((comment) => {
    if (comment.text.startsWith('# sourceMappingURL')) comment.remove()
  })

  if (config.prefix) applyPrefix(root, config.prefix)

  const globalNames = config.prefix
    ? new Map<string, string>()
    : suffixGlobalNames(root, config.hash)

  root.walkRules((rule) => {
    if (isInsideKeyframes(rule)) return
    rule.selector = selectorParser((selectors) => {
      selectors.walk((node) => {
        if (
          (node.type === 'pseudo' && node.value === ':root') ||
          (node.type === 'tag' && DOCUMENT_ROOT_TAGS.has(node.value.toLowerCase()))
        ) {
          if (node.type === 'tag' && node.value.toLowerCase() === 'body') {
            const portalNot = selectorParser.pseudo({
              value: ':not',
              nodes: [selectorParser().astSync(config.portalSelector).first],
            })
            node.replaceWith(selectorParser.pseudo({value: ':scope'}), portalNot)
          } else {
            node.replaceWith(selectorParser.pseudo({value: ':scope'}))
          }
          report.rootSelectors++
        }
      })
    }).processSync(rule.selector)
  })

  root.walkAtRules('font-face', () => {
    report.fontFaces++
  })

  wrapInScope(root, `${config.scope.selector}, ${config.portalSelector}`, report)

  root.walkRules((rule) => {
    if (!isInsideKeyframes(rule) && !hasScopeAncestor(rule)) {
      throw new Error(`Rule "${rule.selector}" was left outside @scope`)
    }
  })

  return {css: print(root), globalNames, report}
}

function applyPrefix(root: Root, prefix: string) {
  root.walk((node) => {
    if (node.type === 'rule') {
      node.selector = replaceUpstreamPrefix(node.selector, prefix)
    } else if (node.type === 'decl') {
      node.prop = replaceUpstreamPrefix(node.prop, prefix)
      node.value = replaceUpstreamPrefix(node.value, prefix)
    } else if (node.type === 'atrule') {
      node.params =
        node.name === 'layer'
          ? node.params.replace(
              new RegExp(`(^|[\\s,])${UPSTREAM_PREFIX}(?=$|[.,\\s])`, 'g'),
              `$1${prefix}`,
            )
          : replaceUpstreamPrefix(node.params, prefix)
    }
  })
}

function suffixGlobalNames(root: Root, hash: string): Map<string, string> {
  const names = new Map<string, string>()
  root.walkAtRules((atRule) => {
    if (GLOBAL_NAME_AT_RULES.has(atRule.name)) names.set(atRule.params, `${atRule.params}-${hash}`)
  })
  if (names.size === 0) return names

  const pattern = new RegExp(
    `(?<![\\w-])(${[...names.keys()].map(escapeRegExp).join('|')})(?![\\w-])`,
    'g',
  )
  root.walk((node) => {
    if (node.type === 'atrule' && GLOBAL_NAME_AT_RULES.has(node.name)) {
      node.params = names.get(node.params) ?? node.params
    } else if (node.type === 'decl') {
      node.value = node.value.replace(pattern, (name) => names.get(name) ?? name)
    }
  })
  return names
}

function isScopable(node: ChildNode): boolean {
  if (node.type === 'rule') return true
  if (node.type === 'atrule' && GROUPING_AT_RULES.has(node.name) && node.nodes) {
    return node.nodes.every((child) => child.type === 'comment' || isScopable(child))
  }
  return false
}

/**
 * Moves each run of consecutive scopable nodes into one `@scope` block. `@layer`
 * blocks, and grouping rules that also hold at-rules `@scope` cannot contain
 * (like `@position-try` inside `@supports`), are recursed into instead.
 */
function wrapInScope(container: Container, selector: string, report: StylesheetReport) {
  let run: ChildNode[] = []

  const flush = () => {
    while (run.length > 0 && run.at(-1)!.type === 'comment') run.pop()
    if (run.length > 0) {
      const scope = postcss.atRule({name: 'scope', params: `(${selector})`})
      run[0]!.before(scope)
      scope.append(run)
      report.scopeBlocks++
    }
    run = []
  }

  // A copy, since scopable nodes move out of `container` while iterating
  for (const node of container.nodes?.slice() ?? []) {
    if (isScopable(node) || (node.type === 'comment' && run.length > 0)) {
      run.push(node)
      continue
    }
    flush()
    if (
      node.type === 'atrule' &&
      node.nodes &&
      (node.name === 'layer' || GROUPING_AT_RULES.has(node.name))
    ) {
      wrapInScope(node, selector, report)
    }
  }
  flush()
}

function hasAtRuleAncestor(node: Node, test: (name: string) => boolean): boolean {
  for (let parent: Node | undefined = node.parent; parent; parent = parent.parent) {
    if (parent.type === 'atrule' && test((parent as AtRule).name)) return true
  }
  return false
}

function isInsideKeyframes(node: Node): boolean {
  return hasAtRuleAncestor(node, (name) => name.endsWith('keyframes'))
}

function hasScopeAncestor(node: Node): boolean {
  return hasAtRuleAncestor(node, (name) => name === 'scope')
}

/** Re-indents the minified upstream sheet so vendored diffs stay reviewable. */
function print(root: Root): string {
  root.walk((node) => {
    node.cleanRaws()
    if (node.type === 'decl') node.raws.between = ': '
    if (node.type === 'rule' || node.type === 'atrule') node.raws.semicolon = true
  })
  root.raws = {after: '\n'}
  // postcss indents with four spaces when the source has no indentation to copy
  return `${root
    .toString()
    .replace(/^(?: {4})+/gm, (indent) => ' '.repeat(indent.length / 2))
    .trim()}\n`
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
