import {existsSync, readdirSync, readFileSync, statSync, writeFileSync} from 'node:fs'
import {dirname, join, relative} from 'node:path'

export const STYLES_SPECIFIER = '@sanity/ui/styles.css'
export const POLYFILLS_SPECIFIER = '@sanity/ui/polyfills'
const STYLES_IMPORT_LINE = `import '${STYLES_SPECIFIER}'`
const POLYFILLS_IMPORT_LINE = `import '${POLYFILLS_SPECIFIER}'`

/** Match a real import/require of a package subpath, not a bare mention. */
function importPresentRegex(specifier: string): RegExp {
  const spec = specifier.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)
  return new RegExp(
    String.raw`(?:^|\n)\s*import\s+(?:[^\n'"]*\bfrom\s+)?['"]${spec}['"]` +
      String.raw`|\brequire\(\s*['"]${spec}['"]\s*\)`,
  )
}

const STYLES_PRESENT = importPresentRegex(STYLES_SPECIFIER)
const POLYFILLS_PRESENT = importPresentRegex(POLYFILLS_SPECIFIER)
const SOURCE_EXT = /\.[jt]sx?$|\.astro$/
const SKIP_DIRS = new Set([
  'node_modules',
  'dist',
  'build',
  '.next',
  '.react-router',
  '.git',
  'out',
])
const SOURCE_ROOTS = ['src', 'app', 'pages', 'components']
const MAX_FILES = 800

export interface StylesheetInfo {
  entry: string
  file: string
  exists: boolean
  imported: boolean
  importedIn?: string
}

export interface WireResult {
  entry: string
  file: string
  imported: boolean
  wrote: boolean
  missing?: boolean
  already?: boolean
}

export function hasStylesImport(content: string): boolean {
  return STYLES_PRESENT.test(content)
}

export function hasPolyfillsImport(content: string): boolean {
  return POLYFILLS_PRESENT.test(content)
}

type HasImport = (content: string) => boolean

function fileHasImport(file: string, hasImport: HasImport): boolean {
  try {
    return hasImport(readFileSync(file, 'utf8'))
  } catch {
    return false
  }
}

function walkSourceFiles(
  root: string,
  budget: {count: number},
  visit: (file: string) => void,
  shouldStop?: () => boolean,
): void {
  const stack = [root]
  while (stack.length > 0 && budget.count < MAX_FILES) {
    const dir = stack.pop()
    if (dir === undefined) break
    let entries
    try {
      entries = readdirSync(dir, {withFileTypes: true})
    } catch {
      continue
    }
    for (const entry of entries) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) stack.push(full)
      } else if (SOURCE_EXT.test(entry.name)) {
        budget.count++
        if (budget.count > MAX_FILES) break
        visit(full)
        if (shouldStop?.()) return
      }
    }
  }
}

/** Bounded recursive walk that returns the first source file with the import. */
function findImportInDir(
  root: string,
  budget: {count: number},
  hasImport: HasImport,
): string | null {
  let found: string | null = null
  walkSourceFiles(
    root,
    budget,
    (file) => {
      if (fileHasImport(file, hasImport)) found = file
    },
    () => found !== null,
  )
  return found
}

/** Every scanned source file that contains the import (entry file included when present). */
export function collectPolyfillsImportFiles(cwd: string, entry: string): string[] {
  const found: string[] = []
  const file = join(cwd, entry)
  if (existsSync(file) && fileHasImport(file, hasPolyfillsImport)) {
    found.push(entry)
  }

  const budget = {count: 0}
  const roots = new Set([dirname(entry), ...SOURCE_ROOTS].map((r) => join(cwd, r)))
  for (const root of Array.from(roots)) {
    if (!existsSync(root)) continue
    try {
      if (!statSync(root).isDirectory()) continue
    } catch {
      continue
    }
    walkSourceFiles(root, budget, (full) => {
      if (fileHasImport(full, hasPolyfillsImport)) {
        const rel = relative(cwd, full)
        if (!found.includes(rel)) found.push(rel)
      }
    })
  }

  return found
}

/**
 * Reports whether the stylesheet is imported. The import only needs to exist
 * once in the module graph, so beyond the prescribed entry we scan the project
 * source roots (bounded) before reporting it missing. That catches imports
 * placed in App.tsx, a route file, or a layout component.
 */
function inspectPackageImport(cwd: string, entry: string, hasImport: HasImport): StylesheetInfo {
  const file = join(cwd, entry)
  const exists = existsSync(file)
  if (exists && fileHasImport(file, hasImport)) return {entry, file, exists, imported: true}

  const budget = {count: 0}
  const roots = new Set([dirname(entry), ...SOURCE_ROOTS].map((r) => join(cwd, r)))
  for (const root of Array.from(roots)) {
    if (!existsSync(root)) continue
    try {
      if (!statSync(root).isDirectory()) continue
    } catch {
      continue
    }
    const found = findImportInDir(root, budget, hasImport)
    if (found)
      return {
        entry,
        file,
        exists,
        imported: true,
        importedIn: relative(cwd, found),
      }
  }

  return {entry, file, exists, imported: false}
}

export function inspectStylesheet(cwd: string, entry: string): StylesheetInfo {
  return inspectPackageImport(cwd, entry, hasStylesImport)
}

export function inspectPolyfills(cwd: string, entry: string): StylesheetInfo {
  return inspectPackageImport(cwd, entry, hasPolyfillsImport)
}

/** True when both imports exist in the file and polyfills appears above the stylesheet. */
export function polyfillsPrecedeStyles(content: string): boolean | null {
  const poly = POLYFILLS_PRESENT.exec(content)
  const styles = STYLES_PRESENT.exec(content)
  if (!poly || !styles) return null
  return poly.index <= styles.index
}

function isDirective(line: string): boolean {
  const trimmed = line.trim()
  return /^['"]use (client|server|strict)['"];?$/.test(trimmed)
}

const NEXT_LINE_COMMENT =
  /eslint-disable-(next-)?line|@ts-(expect-error|ignore)|prettier-ignore|istanbul ignore next/i

export function isNextLineDirectiveComment(line: string): boolean {
  const trimmed = line.trim()
  return trimmed.startsWith('//') && NEXT_LINE_COMMENT.test(trimmed)
}

/** File-level comments only — not next-line eslint/ts/prettier directives. */
export function isSkippableFilePrologueComment(line: string): boolean {
  const trimmed = line.trim()
  if (trimmed.startsWith('//')) {
    if (NEXT_LINE_COMMENT.test(trimmed)) return false
    return true
  }
  return /^\/\*[\s\S]*\*\/$/.test(trimmed) || trimmed.startsWith('*')
}

function nextNonemptyLine(lines: string[], start: number): number | null {
  for (let i = start; i < lines.length; i++) {
    if ((lines[i] ?? '').trim() !== '') return i
  }
  return null
}

/** Index to insert before when the module has no import block yet. */
function prologueInsertIndex(lines: string[]): number {
  let i = 0
  while (i < lines.length) {
    const line = lines[i] ?? ''
    if (isDirective(line) || line.trim() === '' || isSkippableFilePrologueComment(line)) {
      i++
      continue
    }
    if (isNextLineDirectiveComment(line)) {
      const next = nextNonemptyLine(lines, i + 1)
      if (next !== null && isDirective(lines[next] ?? '')) {
        i++
        continue
      }
      break
    }
    break
  }
  return i
}

function isImportLine(line: string): boolean {
  return /^\s*import\b/.test(line)
}

/**
 * True when an import statement finishes on this line: either it ends with a
 * `from '...'` clause or it is a bare side-effect `import '...'`. Used to find
 * the real end of an import block so we never split a multiline import.
 */
function importStatementEnds(line: string): boolean {
  const t = line.trim()
  return /\bfrom\s*['"][^'"]+['"];?\s*$/.test(t) || /^import\s+['"][^'"]+['"];?\s*$/.test(t)
}

function lineImportsSpecifier(line: string, specifier: string): boolean {
  const escaped = specifier.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)
  return new RegExp(String.raw`^\s*import\s+(?:[^\n'"]*\bfrom\s+)?['"]${escaped}['"]`).test(line)
}

/** Inserts an import into a JS/TS module after any leading directive + import block. */
export function injectImportIntoModule(content: string, importLine: string): string {
  const lines = content.split('\n')
  const insertAt = prologueInsertIndex(lines)

  // Track the last line that closes an import statement so a multiline import
  // (`import {\n  a,\n} from 'x'`) is treated as a single unit and we insert
  // after its closing line, never between its lines.
  let lastImport = -1
  let inMultilineImport = false
  for (let i = insertAt; i < lines.length; i++) {
    const line = lines[i] ?? ''
    if (inMultilineImport) {
      if (importStatementEnds(line)) {
        inMultilineImport = false
        lastImport = i
      }
      continue
    }
    if (isImportLine(line)) {
      lastImport = i
      if (!importStatementEnds(line)) inMultilineImport = true
    } else if (line.trim() !== '' && lastImport !== -1) {
      break
    }
  }

  const at = lastImport === -1 ? insertAt : lastImport + 1
  lines.splice(at, 0, importLine)
  return lines.join('\n')
}

function injectBeforeStylesImport(content: string, importLine: string): string | null {
  const lines = content.split('\n')
  const stylesLine = lines.findIndex((line) => lineImportsSpecifier(line, STYLES_SPECIFIER))
  if (stylesLine === -1) return null
  lines.splice(stylesLine, 0, importLine)
  return lines.join('\n')
}

/** Inserts an import inside an Astro frontmatter fence, creating one if absent. */
function injectIntoAstro(content: string, importLine: string): string {
  if (content.startsWith('---')) {
    const end = content.indexOf('\n---', 3)
    if (end !== -1) {
      const beforeStyles = injectBeforeStylesImport(content.slice(0, end), importLine)
      if (beforeStyles !== null) return `${beforeStyles}${content.slice(end)}`
      const head = content.slice(0, end)
      const tail = content.slice(end)
      return `${head}\n${importLine}${tail}`
    }
  }
  return `---\n${importLine}\n---\n${content}`
}

function injectPackageImport(
  content: string,
  entry: string,
  importLine: string,
  beforeStyles = false,
): string {
  if (beforeStyles) {
    const before = injectBeforeStylesImport(content, importLine)
    if (before !== null) return before
  }
  return entry.endsWith('.astro')
    ? injectIntoAstro(content, importLine)
    : injectImportIntoModule(content, importLine)
}

function wirePackageImport(
  cwd: string,
  entry: string,
  {
    dryRun = false,
    importLine,
    hasImport,
    insertBeforeStyles = false,
  }: {
    dryRun?: boolean
    importLine: string
    hasImport: HasImport
    insertBeforeStyles?: boolean
  },
): WireResult {
  const file = join(cwd, entry)
  if (!existsSync(file)) return {entry, file, missing: true, imported: false, wrote: false}

  const content = readFileSync(file, 'utf8')
  if (hasImport(content)) {
    return {
      entry,
      file,
      missing: false,
      imported: true,
      wrote: false,
      already: true,
    }
  }

  const next = injectPackageImport(content, entry, importLine, insertBeforeStyles)
  if (!dryRun) writeFileSync(file, next)
  return {entry, file, missing: false, imported: true, wrote: !dryRun}
}

export function wirePolyfillsImport(cwd: string, entry: string, {dryRun = false} = {}): WireResult {
  return wirePackageImport(cwd, entry, {
    dryRun,
    importLine: POLYFILLS_IMPORT_LINE,
    hasImport: hasPolyfillsImport,
    insertBeforeStyles: true,
  })
}

export function wireStylesheet(cwd: string, entry: string, {dryRun = false} = {}): WireResult {
  return wirePackageImport(cwd, entry, {
    dryRun,
    importLine: STYLES_IMPORT_LINE,
    hasImport: hasStylesImport,
  })
}
