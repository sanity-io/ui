import {createHash} from 'node:crypto'

import selectorParser from 'postcss-selector-parser'

/** The prefix every class name, custom property and global CSS name in `@sanity/ui` starts with. */
export const UPSTREAM_PREFIX = 'sui'

/** Attribute placed on a vendored copy's portal container, keyed by its config hash. */
export const PORTAL_ATTRIBUTE = 'data-sanity-ui-portal'

export interface ScopeAttribute {
  name: string
  value: string
}

/**
 * The app-wrapper selector everything is scoped to. It is restricted to classes
 * and attributes so `scopeProps` can be spread onto the app wrapper element.
 */
export interface VendorScope {
  selector: string
  classes: string[]
  attributes: ScopeAttribute[]
}

export interface VendorConfig {
  scope: VendorScope
  /** Replaces `sui` in class names, custom properties and global CSS names. */
  prefix: string | null
  /** Short, stable hash of scope and prefix; suffixes global CSS names when there is no prefix. */
  hash: string
  /** Selector matching this copy's portal container, scoped alongside `scope.selector`. */
  portalSelector: string
}

const IDENT = /^[a-zA-Z_][\w-]*$/
const ATTRIBUTE_VALUE = /^[\w-]*$/
const PREFIX = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/

export function parseScope(input: string): VendorScope {
  const trimmed = input.trim()
  if (!trimmed) throw new Error('--scope needs a selector, for example --scope .ui5-app')

  let root: selectorParser.Root
  try {
    root = selectorParser().astSync(trimmed)
  } catch (error) {
    throw new Error(`--scope "${trimmed}" is not a valid selector: ${(error as Error).message}`, {
      cause: error,
    })
  }

  if (root.nodes.length !== 1) {
    throw new Error(`--scope must be a single selector, got "${trimmed}"`)
  }

  const classes: string[] = []
  const attributes: ScopeAttribute[] = []

  for (const node of root.nodes[0]!.nodes) {
    if (node.type === 'class' && IDENT.test(node.value)) {
      classes.push(node.value)
      continue
    }

    if (
      node.type === 'attribute' &&
      IDENT.test(node.attribute) &&
      (node.operator === undefined || node.operator === '=') &&
      !node.insensitive &&
      ATTRIBUTE_VALUE.test(node.value ?? '')
    ) {
      attributes.push({name: node.attribute, value: node.value ?? ''})
      continue
    }

    throw new Error(
      `--scope "${trimmed}" must be classes and attributes on one element, like ".ui5-app" or '[data-ui5="studio"]'; "${String(node)}" is not supported`,
    )
  }

  if (classes.length === 0 && attributes.length === 0) {
    throw new Error(`--scope "${trimmed}" must contain a class or an attribute selector`)
  }

  return {
    selector: [
      ...classes.map((name) => `.${name}`),
      ...attributes.map(({name, value}) => (value ? `[${name}="${value}"]` : `[${name}]`)),
    ].join(''),
    classes,
    attributes,
  }
}

export function parsePrefix(input: string | undefined): string | null {
  if (input === undefined) return null
  if (!PREFIX.test(input)) {
    throw new Error(
      `--prefix "${input}" must be lowercase letters and digits, optionally separated by single dashes`,
    )
  }
  if (input === UPSTREAM_PREFIX) {
    throw new Error(
      `--prefix "${UPSTREAM_PREFIX}" is the upstream prefix and would not isolate anything`,
    )
  }
  return input
}

export function createVendorConfig(scope: string, prefix?: string): VendorConfig {
  const parsedScope = parseScope(scope)
  const parsedPrefix = parsePrefix(prefix)
  const hash = createHash('sha256')
    .update(`${parsedScope.selector}\0${parsedPrefix ?? ''}`)
    .digest('hex')
    .slice(0, 6)

  return {
    scope: parsedScope,
    prefix: parsedPrefix,
    hash,
    portalSelector: `[${PORTAL_ATTRIBUTE}="${hash}"]`,
  }
}

const UPSTREAM_NAME = new RegExp(`(?<![\\w-])(--)?${UPSTREAM_PREFIX}-`, 'g')

/** Swaps the upstream `sui-`/`--sui-` prefix for `prefix`, leaving names that only contain it alone. */
export function replaceUpstreamPrefix(text: string, prefix: string): string {
  return text.replace(
    UPSTREAM_NAME,
    (_match, dashes: string | undefined) => `${dashes ?? ''}${prefix}-`,
  )
}

export function hasUpstreamPrefix(text: string): boolean {
  return new RegExp(UPSTREAM_NAME.source).test(text)
}
