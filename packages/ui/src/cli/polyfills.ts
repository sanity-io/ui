import {existsSync, readFileSync, writeFileSync} from 'node:fs'
import {dirname, join, relative} from 'node:path'

import {
  hasPolyfillsImport,
  inspectPolyfills,
  POLYFILLS_SPECIFIER,
  type StylesheetInfo,
  type WireResult,
  wirePolyfillsImport,
} from './styles.js'
import type {Framework} from './types.js'

export const NEXT_POLYFILLS_FILE = 'sanity-ui-polyfills.tsx'
export const NEXT_POLYFILLS_COMPONENT = 'SanityUiPolyfills'

const POLYFILLS_IMPORT_LINE = `import '${POLYFILLS_SPECIFIER}'`
const ASTRO_POLYFILLS_SCRIPT = `<script>\n  import '${POLYFILLS_SPECIFIER}'\n</script>\n`

export interface PolyfillsWireResult extends WireResult {
  wrapperFile?: string
}

function hasUseClientDirective(content: string): boolean {
  return /^\s*['"]use client['"];?\s*$/m.test(content)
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

export function hasPolyfillsInAstroClientScript(content: string): boolean {
  const end = content.indexOf('\n---', 3)
  if (end === -1) return false
  const rest = content.slice(end + 4)
  return /<script[^>]*>[\s\S]*?import\s+['"]@sanity\/ui\/polyfills['"][\s\S]*?<\/script>/i.test(
    rest,
  )
}

function usesNextPolyfillsWrapper(content: string): boolean {
  return (
    new RegExp(String.raw`import\s+\{\s*${NEXT_POLYFILLS_COMPONENT}\s*\}`).test(content) &&
    /<SanityUiPolyfills\s*\/>/.test(content)
  )
}

function nextPolyfillsWrapperPath(cwd: string, entry: string): string {
  return join(cwd, dirname(entry), NEXT_POLYFILLS_FILE)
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
  const importLine = `import {${NEXT_POLYFILLS_COMPONENT}} from './sanity-ui-polyfills'`
  let next = stripBarePolyfillsImport(content)
  if (!new RegExp(String.raw`import\s+\{\s*${NEXT_POLYFILLS_COMPONENT}\s*\}`).test(next)) {
    next = injectImportLine(next, importLine)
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

function injectImportLine(content: string, importLine: string): string {
  const lines = content.split('\n')
  let insertAt = 0
  while (insertAt < lines.length) {
    const line = lines[insertAt] ?? ''
    if (/^['"]use (client|server)['"];?$/.test(line.trim()) || line.trim() === '') insertAt++
    else break
  }
  let lastImport = -1
  for (let i = insertAt; i < lines.length; i++) {
    const line = lines[i] ?? ''
    if (/^\s*import\b/.test(line)) lastImport = i
    else if (line.trim() !== '' && lastImport !== -1) break
  }
  const at = lastImport === -1 ? insertAt : lastImport + 1
  lines.splice(at, 0, importLine)
  return lines.join('\n')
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
    return `---\n---\n${ASTRO_POLYFILLS_SCRIPT}${next}`
  }
  const insertAt = end + 4
  return `${next.slice(0, insertAt)}\n${ASTRO_POLYFILLS_SCRIPT}${next.slice(insertAt)}`
}

function isNextAppRootLayout(entry: string, framework: Framework): boolean {
  return framework === 'next-app' && /(?:^|\/)app\/layout\.[jt]sx?$/.test(entry)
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

  if (relPath.endsWith('.astro')) {
    return hasPolyfillsInAstroClientScript(content)
  }

  if (isNextAppRootLayout(relPath, framework)) {
    if (hasUseClientDirective(content)) return true
    if (usesNextPolyfillsWrapper(content)) return true
    return false
  }

  if (framework === 'next-app' && relPath.endsWith(NEXT_POLYFILLS_FILE)) {
    return hasUseClientDirective(content)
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
  if (!wired.imported) return {...wired, effective: false}

  const rel = wired.importedIn ?? entry
  const file = join(cwd, rel)
  try {
    const content = readFileSync(file, 'utf8')
    if (isPolyfillsImportEffective(rel, content, framework)) {
      return {...wired, effective: true}
    }
  } catch {
    return {...wired, effective: false}
  }

  if (framework === 'next-app' && isNextAppRootLayout(entry, framework)) {
    const layoutPath = join(cwd, entry)
    try {
      const layout = readFileSync(layoutPath, 'utf8')
      if (usesNextPolyfillsWrapper(layout)) {
        const wrapper = nextPolyfillsWrapperPath(cwd, entry)
        if (existsSync(wrapper) && hasPolyfillsImport(readFileSync(wrapper, 'utf8'))) {
          return {...wired, effective: true, importedIn: relative(cwd, wrapper)}
        }
      }
    } catch {
      // fall through
    }
  }

  return {...wired, effective: false}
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
    let wrote = false

    if (!existsSync(wrapperFile)) {
      if (!dryRun) writeFileSync(wrapperFile, nextPolyfillsWrapperSource())
      wrote = true
    } else if (!hasPolyfillsImport(readFileSync(wrapperFile, 'utf8'))) {
      if (!dryRun) writeFileSync(wrapperFile, nextPolyfillsWrapperSource())
      wrote = true
    }

    const nextLayout = injectNextPolyfillsWrapperUsage(content)
    if (!dryRun && nextLayout !== content) writeFileSync(file, nextLayout)
    wrote = wrote || nextLayout !== content

    return {
      entry,
      file,
      missing: false,
      imported: true,
      wrote: !dryRun && wrote,
      wrapperFile: wrapperRel,
    }
  }

  return wirePolyfillsImport(cwd, entry, {dryRun})
}
