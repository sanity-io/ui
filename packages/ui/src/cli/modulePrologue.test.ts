import {describe, expect, it} from 'vitest'

import {analyzeModulePrologue, moduleHasUseClient} from './modulePrologue.js'

describe('analyzeModulePrologue', () => {
  it('detects use client after a file-level comment', () => {
    const content = `// @ts-nocheck\n'use client'\n\nexport default function Layout() {}\n`
    const analysis = analyzeModulePrologue(content)
    expect(analysis.isClientModule).toBe(true)
    expect(analysis.insertBeforeIndex).toBe(3)
  })

  it('detects use client after a next-line comment', () => {
    const content = `// eslint-disable-next-line import/no-unassigned-import\n'use client'\nexport default {}\n`
    expect(moduleHasUseClient(content)).toBe(true)
    expect(analyzeModulePrologue(content).insertBeforeIndex).toBe(2)
  })

  it('places imports before next-line comments that guard the next statement', () => {
    const content = `// eslint-disable-next-line no-console\nconsole.log('boot')\n`
    const analysis = analyzeModulePrologue(content)
    expect(analysis.isClientModule).toBe(false)
    expect(analysis.insertBeforeIndex).toBe(0)
  })

  it('places imports after use client when a next-line comment precedes it', () => {
    const content = `// @ts-expect-error preview types\n'use client'\n\nexport default function Layout() {}\n`
    expect(analyzeModulePrologue(content).insertBeforeIndex).toBe(3)
  })

  it('detects use client after a multiline block comment', () => {
    const content = `/**\n * Root layout\n * And this\n */\n'use client'\n\nexport default function Layout() {}\n`
    const analysis = analyzeModulePrologue(content)
    expect(analysis.isClientModule).toBe(true)
    expect(analysis.insertBeforeIndex).toBe(6)
  })

  it('detects use client after a multiline comment and a next-line directive', () => {
    const content = `/**\n * Licensed under MIT\n */\n// @ts-expect-error types\n'use client'\nexport default {}\n`
    expect(moduleHasUseClient(content)).toBe(true)
    expect(analyzeModulePrologue(content).insertBeforeIndex).toBe(5)
  })
})
