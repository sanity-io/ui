/**
 * Shared scan of the top of a JS/TS module. Used when inserting imports and
 * when classifying Next.js client vs server entry files.
 */
export interface ModulePrologueAnalysis {
  isClientModule: boolean
  /** Line index to insert before when the module has no import block yet. */
  insertBeforeIndex: number
}

const USE_CLIENT = /^['"]use client['"];?$/
const USE_SERVER = /^['"]use (server|strict)['"];?$/
const MODULE_DIRECTIVE = /^['"]use (client|server|strict)['"];?$/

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

function isModuleDirective(line: string): boolean {
  return MODULE_DIRECTIVE.test(line.trim())
}

function nextNonemptyLine(lines: string[], start: number): number | null {
  for (let i = start; i < lines.length; i++) {
    if ((lines[i] ?? '').trim() !== '') return i
  }
  return null
}

function isPrologueSkippableForClientScan(line: string): boolean {
  const trimmed = line.trim()
  return trimmed === '' || isSkippableFilePrologueComment(line) || isNextLineDirectiveComment(line)
}

function insertBeforeIndex(lines: string[]): number {
  let i = 0
  while (i < lines.length) {
    const line = lines[i] ?? ''
    if (isModuleDirective(line) || line.trim() === '' || isSkippableFilePrologueComment(line)) {
      i++
      continue
    }
    if (isNextLineDirectiveComment(line)) {
      const next = nextNonemptyLine(lines, i + 1)
      if (next !== null && isModuleDirective(lines[next] ?? '')) {
        i++
        continue
      }
      break
    }
    break
  }
  return i
}

function isClientModuleFromLines(lines: string[]): boolean {
  for (const line of lines) {
    if (isPrologueSkippableForClientScan(line)) continue
    const trimmed = line.trim()
    if (USE_CLIENT.test(trimmed)) return true
    if (USE_SERVER.test(trimmed)) return false
    break
  }
  return false
}

export function analyzeModulePrologue(content: string): ModulePrologueAnalysis {
  const lines = content.split('\n')
  return {
    isClientModule: isClientModuleFromLines(lines),
    insertBeforeIndex: insertBeforeIndex(lines),
  }
}

export function moduleHasUseClient(content: string): boolean {
  return analyzeModulePrologue(content).isClientModule
}
