import {existsSync, readFileSync, writeFileSync} from 'node:fs'
import {dirname, join, relative} from 'node:path'

import {
  collectPolyfillsImportFiles,
  hasPolyfillsImport,
  injectImportIntoModule,
  inspectPolyfills,
  POLYFILLS_SPECIFIER,
  type StylesheetInfo,
  type WireResult,
  wirePolyfillsImport,
} from './styles.js'
import type {Framework} from './types.js'

export const NEXT_POLYFILLS_COMPONENT = 'SanityUiPolyfills'

const ASTRO_POLYFILLS_SCRIPT = `<script>\n  import '${POLYFILLS_SPECIFIER}'\n</script>\n`
const NEXT_WRAPPER_BASENAME = 'sanity-ui-polyfills'

export interface PolyfillsWireResult extends WireResult {
  wrapperFile?: string
}

export function nextPolyfillsWrapperFilename(entry: string): string {
  return /\.jsx?$/i.test(entry) ? `${NEXT_WRAPPER_BASENAME}.jsx` : `${NEXT_WRAPPER_BASENAME}.tsx`
}

function isNextPolyfillsWrapperPath(relPath: string): boolean {
  return /sanity-ui-polyfills\.[jt]sx$/i.test(relPath)
}

function isPrologueComment(line: string): boolean {
  const trimmed = line.trim()
  return (
    trimmed === '' ||
    trimmed.startsWith('//') ||
    /^\/\*[\s\S]*\*\/$/.test(trimmed) ||
    trimmed.startsWith('*')
  )
}

function hasUseClientDirective(content: string): boolean {
  const lines = content.split('\n')
  for (const line of lines) {
    if (isPrologueComment(line)) continue
    const trimmed = line.trim()
    if (/^['"]use client['"];?$/.test(trimmed)) return true
    if (/^['"]use (server|strict)['"];?$/.test(trimmed)) return false
    break
  }
  return false
}

function astroFrontmatter(content: string): string | null {
  if (!content.startsWith('---')) return null
  const end = content.indexOf('\n---', 3)
  if (end === -1) return null
  return content.slice(0, end)
}

export function hasPolyfillsInAstroFrontmatter(content: string): boolean {
  const fm = astroFrontmatter(content)
  return fm ? hasPolyfillsImport(fm) : false
}

function isBundledAstroScriptOpenTag(openTag: string): boolean {
  if (/is:inline/i.test(openTag)) return false
  if (/\bsrc\s*=/i.test(openTag)) return false
  if (/\btype\s*=/i.test(openTag)) return false
  if (/\bdefer\b/i.test(openTag)) return false
  return true
}

function astroPolyfillsSearchRegion(content: string): string {
  if (!content.startsWith('---')) return content
  const end = content.indexOf('\n---', 3)
  return end === -1 ? content : content.slice(end + 4)
}

export function hasPolyfillsInAstroClientScript(content: string): boolean {
  const region = astroPolyfillsSearchRegion(content)
  const scripts = region.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)
  for (const match of scripts) {
    const openTag = match[1] ?? ''
    const body = match[2] ?? ''
    if (!isBundledAstroScriptOpenTag(openTag)) continue
    if (/import\s+['"]@sanity\/ui\/polyfills['"]/.test(body)) return true
  }
  return false
}

function usesNextPolyfillsWrapper(content: string): boolean {
  return (
    new RegExp(String.raw`import\s+\{\s*${NEXT_POLYFILLS_COMPONENT}\s*\}`).test(content) &&
    /<SanityUiPolyfills\s*\/>/.test(content)
  )
}

function nextPolyfillsWrapperPath(cwd: string, entry: string): string {
  return join(cwd, dirname(entry), nextPolyfillsWrapperFilename(entry))
}

function nextPolyfillsWrapperSource(): string {
  return `'use client'

import '${POLYFILLS_SPECIFIER}'

export function ${NEXT_POLYFILLS_COMPONENT}() {
  return null
}
`
}

function stripBarePolyfillsImport(content: string): string {
  return content
    .split('\n')
    .filter((line) => !/^\s*import\s+['"]@sanity\/ui\/polyfills['"]/.test(line))
    .join('\n')
}

function injectNextPolyfillsWrapperUsage(content: string): string {
  const importLine = `import {${NEXT_POLYFILLS_COMPONENT}} from './${NEXT_WRAPPER_BASENAME}'`
  let next = stripBarePolyfillsImport(content)
  if (!new RegExp(String.raw`import\s+\{\s*${NEXT_POLYFILLS_COMPONENT}\s*\}`).test(next)) {
    next = injectImportIntoModule(next, importLine)
  }
  if (!/<SanityUiPolyfills\s*\/>/.test(next)) {
    if (/<body[^>]*>/.test(next)) {
      next = next.replace(/<body([^>]*)>/, `<body$1>\n        <${NEXT_POLYFILLS_COMPONENT} />`)
    } else {
      next = next.replace(/\{children\}/, `<${NEXT_POLYFILLS_COMPONENT} />\n        {children}`)
    }
  }
  return next
}

function stripPolyfillsFromAstroFrontmatter(content: string): string {
  const fm = astroFrontmatter(content)
  if (!fm || !hasPolyfillsImport(fm)) return content
  const end = content.indexOf('\n---', 3)
  const head = fm
    .split('\n')
    .filter((line) => !/^\s*import\s+['"]@sanity\/ui\/polyfills['"]/.test(line))
    .join('\n')
  return `${head}${content.slice(end)}`
}

function injectAstroPolyfillsScript(content: string): string {
  let next = stripPolyfillsFromAstroFrontmatter(content)
  if (hasPolyfillsInAstroClientScript(next)) return next
  const end = next.indexOf('\n---', 3)
  if (end === -1) {
    return `${ASTRO_POLYFILLS_SCRIPT}${next}`
  }
  const insertAt = end + 4
  return `${next.slice(0, insertAt)}\n${ASTRO_POLYFILLS_SCRIPT}${next.slice(insertAt)}`
}

function isNextAppRootLayout(entry: string, framework: Framework): boolean {
  return framework === 'next-app' && /(?:^|\/)app\/layout\.[jt]sx?$/i.test(entry)
}

function isNextMountedWrapperEffective(
  cwd: string,
  entry: string,
  layoutContent: string,
): string | null {
  if (!usesNextPolyfillsWrapper(layoutContent)) return null
  const wrapperPath = nextPolyfillsWrapperPath(cwd, entry)
  if (!existsSync(wrapperPath)) return null
  const wrapper = readFileSync(wrapperPath, 'utf8')
  if (!hasUseClientDirective(wrapper) || !hasPolyfillsImport(wrapper)) return null
  return relative(cwd, wrapperPath)
}

/**
 * True when the polyfills import in this file will run in the browser for the
 * detected framework (not merely present in source).
 */
export function isPolyfillsImportEffective(
  relPath: string,
  content: string,
  framework: Framework,
): boolean {
  if (!hasPolyfillsImport(content)) return false

  if (isNextPolyfillsWrapperPath(relPath)) {
    if (!hasUseClientDirective(content) || !hasPolyfillsImport(content)) return false
    // In Next App Router, a standalone wrapper only counts when the root layout mounts it.
    if (framework === 'next-app') return false
    return true
  }

  if (relPath.endsWith('.astro')) {
    return hasPolyfillsInAstroClientScript(content)
  }

  if (isNextAppRootLayout(relPath, framework)) {
    if (hasUseClientDirective(content)) return true
    return usesNextPolyfillsWrapper(content)
  }

  if (hasUseClientDirective(content)) return true

  return framework !== 'next-app'
}

export function inspectPolyfillsEffective(
  cwd: string,
  entry: string,
  framework: Framework,
): StylesheetInfo & {effective: boolean} {
  const wired = inspectPolyfills(cwd, entry)
  const locations = collectPolyfillsImportFiles(cwd, entry)
  if (locations.length === 0) {
    return {...wired, imported: false, effective: false}
  }

  let effectiveIn: string | undefined
  for (const rel of locations) {
    try {
      const content = readFileSync(join(cwd, rel), 'utf8')
      if (isPolyfillsImportEffective(rel, content, framework)) {
        effectiveIn = rel
        break
      }
    } catch {
      // try next location
    }
  }

  if (!effectiveIn && framework === 'next-app' && isNextAppRootLayout(entry, framework)) {
    try {
      const layout = readFileSync(join(cwd, entry), 'utf8')
      effectiveIn = isNextMountedWrapperEffective(cwd, entry, layout) ?? undefined
    } catch {
      // fall through
    }
  }

  return {
    ...wired,
    imported: true,
    importedIn: effectiveIn ?? locations[0],
    effective: Boolean(effectiveIn),
  }
}

function ensureNextPolyfillsWrapper(cwd: string, entry: string, dryRun: boolean): boolean {
  const wrapperFile = nextPolyfillsWrapperPath(cwd, entry)
  const source = nextPolyfillsWrapperSource()
  if (!existsSync(wrapperFile)) {
    if (!dryRun) writeFileSync(wrapperFile, source)
    return true
  }
  const existing = readFileSync(wrapperFile, 'utf8')
  if (!hasUseClientDirective(existing) || !hasPolyfillsImport(existing)) {
    if (!dryRun) writeFileSync(wrapperFile, source)
    return true
  }
  return false
}

export function wirePolyfills(
  cwd: string,
  {framework, entry, exists: entryExists}: {framework: Framework; entry: string; exists: boolean},
  {dryRun = false} = {},
): PolyfillsWireResult {
  const file = join(cwd, entry)
  if (!entryExists || !existsSync(file)) {
    return {entry, file, missing: true, imported: false, wrote: false}
  }

  const content = readFileSync(file, 'utf8')
  const wired = inspectPolyfillsEffective(cwd, entry, framework)
  if (wired.imported && wired.effective) {
    return {entry, file, missing: false, imported: true, wrote: false, already: true}
  }

  if (framework === 'astro' && entry.endsWith('.astro')) {
    const next = injectAstroPolyfillsScript(content)
    if (!dryRun && next !== content) writeFileSync(file, next)
    return {
      entry,
      file,
      missing: false,
      imported: true,
      wrote: !dryRun && next !== content,
    }
  }

  if (
    framework === 'next-app' &&
    isNextAppRootLayout(entry, framework) &&
    !hasUseClientDirective(content)
  ) {
    const wrapperFile = nextPolyfillsWrapperPath(cwd, entry)
    const wrapperRel = relative(cwd, wrapperFile)
    const wrapperWrote = ensureNextPolyfillsWrapper(cwd, entry, dryRun)
    const nextLayout = injectNextPolyfillsWrapperUsage(content)
    const layoutWrote = nextLayout !== content
    if (!dryRun && layoutWrote) writeFileSync(file, nextLayout)

    return {
      entry,
      file,
      missing: false,
      imported: true,
      wrote: !dryRun && (wrapperWrote || layoutWrote),
      wrapperFile: wrapperRel,
    }
  }

  return wirePolyfillsImport(cwd, entry, {dryRun})
}
