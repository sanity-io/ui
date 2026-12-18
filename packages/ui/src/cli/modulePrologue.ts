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
  if (/^\/\*[\s\S]*\*\/$/.test(trimmed)) return true
  if (trimmed.startsWith('/*') && !trimmed.includes('*/')) return true
  return trimmed.startsWith('*')
}

type PrologueLineKind = 'empty' | 'fileComment' | 'nextLineDirective' | 'meaningful'

function classifyPrologueLine(
  line: string,
  inBlockComment: boolean,
): {kind: PrologueLineKind; inBlockComment: boolean} {
  const trimmed = line.trim()

  if (inBlockComment) {
    return {
      kind: 'fileComment',
      inBlockComment: !trimmed.includes('*/'),
    }
  }

  if (trimmed === '') {
    return {kind: 'empty', inBlockComment: false}
  }

  if (trimmed.startsWith('//')) {
    if (NEXT_LINE_COMMENT.test(trimmed)) {
      return {kind: 'nextLineDirective', inBlockComment: false}
    }
    return {kind: 'fileComment', inBlockComment: false}
  }

  if (/^\/\*[\s\S]*\*\/$/.test(trimmed) || trimmed.startsWith('*')) {
    return {kind: 'fileComment', inBlockComment: false}
  }

  const blockStart = trimmed.indexOf('/*')
  if (blockStart !== -1) {
    const rest = trimmed.slice(blockStart)
    const closesOnLine = rest.includes('*/')
    const codeBefore = trimmed.slice(0, blockStart).trim()
    if (codeBefore === '') {
      return {kind: 'fileComment', inBlockComment: !closesOnLine}
    }
    return {kind: 'meaningful', inBlockComment: !closesOnLine}
  }

  return {kind: 'meaningful', inBlockComment: false}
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

function insertBeforeIndex(lines: string[]): number {
  let inBlockComment = false
  let i = 0
  while (i < lines.length) {
    const line = lines[i] ?? ''
    const {kind, inBlockComment: nextInBlock} = classifyPrologueLine(line, inBlockComment)
    inBlockComment = nextInBlock

    if (kind === 'empty' || kind === 'fileComment' || isModuleDirective(line)) {
      i++
      continue
    }
    if (kind === 'nextLineDirective') {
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
  let inBlockComment = false
  for (const line of lines) {
    const {kind, inBlockComment: nextInBlock} = classifyPrologueLine(line, inBlockComment)
    inBlockComment = nextInBlock

    if (kind === 'empty' || kind === 'fileComment' || kind === 'nextLineDirective') continue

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
