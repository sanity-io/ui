import {replaceUpstreamPrefix, UPSTREAM_PREFIX, type VendorConfig} from './options.js'

export const SCOPE_MODULE = './scope.js'

const ANCHOR_PREFIX = `--${UPSTREAM_PREFIX}-anchor-`
const PORTAL_TARGET = /createPortal\(([^(),]+),\s*document\.body\)/g
const PORTAL_CONTAINER = 'vendoredPortalContainer'
const SOURCE_MAP_COMMENT = /\n*\/\/# sourceMappingURL=\S*\s*$/

export interface TransformedModule {
  code: string
  portals: number
}

/**
 * Rewrites one compiled module of the package so it matches the scoped
 * stylesheet: class names and custom properties get the prefix (when set),
 * names that CSS keeps in one document-wide namespace (`@keyframes` and
 * `anchor-name`) get the same suffix as the stylesheet, and portals render into
 * a container that matches the scope instead of `document.body`.
 */
export function transformModule(
  code: string,
  config: VendorConfig,
  globalNames: ReadonlyMap<string, string>,
): TransformedModule {
  let result = code.replace(SOURCE_MAP_COMMENT, '\n')

  if (config.prefix) {
    result = replaceUpstreamPrefix(result, config.prefix)
  } else {
    for (const [from, to] of globalNames) {
      result = result.replace(
        new RegExp(`(["'\`])${escapeRegExp(from)}\\1`, 'g'),
        (_match, quote: string) => `${quote}${to}${quote}`,
      )
    }
    result = result.replaceAll(ANCHOR_PREFIX, `${ANCHOR_PREFIX}${config.hash}-`)
  }

  let portals = 0
  result = result.replace(PORTAL_TARGET, (_match, node: string) => {
    portals++
    return `createPortal(${node}, ${PORTAL_CONTAINER}())`
  })

  if (portals > 0) {
    if (code.includes(PORTAL_CONTAINER)) {
      throw new Error(`Cannot add the portal import: "${PORTAL_CONTAINER}" is already declared`)
    }
    result = insertImport(
      result,
      `import { getPortalContainer as ${PORTAL_CONTAINER} } from "${SCOPE_MODULE}";\n`,
    )
  }

  const calls = result.match(/\bcreatePortal\(/g)?.length ?? 0
  if (calls !== portals) {
    throw new Error(
      `Found ${calls} createPortal calls but could only point ${portals} at the scoped container; a portal into document.body would render outside the scope`,
    )
  }

  return {code: result, portals}
}

/** Inserts after a leading `"use client"` directive, which must stay the first statement. */
function insertImport(code: string, statement: string): string {
  const directive = /^(["'])use client\1;?\n/.exec(code)
  if (!directive) return `${statement}${code}`
  return `${directive[0]}${statement}${code.slice(directive[0].length)}`
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
