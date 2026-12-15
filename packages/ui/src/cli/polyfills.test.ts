import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

import {afterEach, beforeEach, describe, expect, it} from 'vitest'

import {
  hasPolyfillsInAstroClientScript,
  hasPolyfillsInAstroFrontmatter,
  inspectPolyfillsEffective,
  isPolyfillsImportEffective,
  NEXT_POLYFILLS_FILE,
  wirePolyfills,
} from './polyfills.js'
import {wirePolyfillsImport} from './styles.js'

describe('wirePolyfillsImport (vite/react)', () => {
  let dir: string
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'sui-polyfills-'))
  })
  afterEach(() => {
    rmSync(dir, {recursive: true, force: true})
  })

  function write(rel: string, content: string): void {
    const full = join(dir, rel)
    mkdirSync(join(full, '..'), {recursive: true})
    writeFileSync(full, content)
  }

  it('inserts above an existing stylesheet import', () => {
    write(
      'src/main.tsx',
      `import App from './App'\nimport '@sanity/ui/styles.css'\n\ncreateRoot()\n`,
    )
    wirePolyfillsImport(dir, 'src/main.tsx')
    const content = readFileSync(join(dir, 'src/main.tsx'), 'utf8')
    expect(content).toContain(`import '@sanity/ui/polyfills'\nimport '@sanity/ui/styles.css'`)
  })
})

describe('wirePolyfills next-app', () => {
  let dir: string
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'sui-polyfills-next-'))
  })
  afterEach(() => {
    rmSync(dir, {recursive: true, force: true})
  })

  function write(rel: string, content: string): void {
    const full = join(dir, rel)
    mkdirSync(join(full, '..'), {recursive: true})
    writeFileSync(full, content)
  }

  it('creates a client wrapper and mounts it in a server layout', () => {
    write(
      'app/layout.tsx',
      `import '@sanity/ui/styles.css'\n\nexport default function RootLayout({children}: {children: React.ReactNode}) {\n  return (\n    <html>\n      <body>{children}</body>\n    </html>\n  )\n}\n`,
    )
    const result = wirePolyfills(
      dir,
      {framework: 'next-app', entry: 'app/layout.tsx', exists: true},
      {dryRun: false},
    )
    expect(result.wrote).toBe(true)
    expect(existsSync(join(dir, 'app', NEXT_POLYFILLS_FILE))).toBe(true)
    const layout = readFileSync(join(dir, 'app/layout.tsx'), 'utf8')
    expect(layout).not.toMatch(/^\s*import\s+['"]@sanity\/ui\/polyfills['"]/m)
    expect(layout).toContain('<SanityUiPolyfills />')
    const wrapper = readFileSync(join(dir, 'app', NEXT_POLYFILLS_FILE), 'utf8')
    expect(wrapper).toContain(`'use client'`)
    expect(wrapper).toContain(`import '@sanity/ui/polyfills'`)
  })
})

describe('wirePolyfills astro', () => {
  let dir: string
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'sui-polyfills-astro-'))
  })
  afterEach(() => {
    rmSync(dir, {recursive: true, force: true})
  })

  it('moves polyfills from frontmatter into a client script', () => {
    const rel = 'src/layouts/Layout.astro'
    const full = join(dir, rel)
    mkdirSync(join(full, '..'), {recursive: true})
    writeFileSync(
      full,
      `---\nimport '@sanity/ui/polyfills'\nimport '@sanity/ui/styles.css'\n---\n<html></html>\n`,
    )
    wirePolyfills(dir, {framework: 'astro', entry: rel, exists: true}, {dryRun: false})
    const content = readFileSync(full, 'utf8')
    expect(hasPolyfillsInAstroFrontmatter(content)).toBe(false)
    expect(hasPolyfillsInAstroClientScript(content)).toBe(true)
    expect(content).toContain(`import '@sanity/ui/styles.css'`)
  })
})

describe('inspectPolyfillsEffective', () => {
  it('rejects astro frontmatter-only imports', () => {
    const content = `---\nimport '@sanity/ui/polyfills'\n---\n`
    expect(isPolyfillsImportEffective('src/layouts/Layout.astro', content, 'astro')).toBe(false)
  })

  it('accepts imports in a use client module', () => {
    const content = `'use client'\nimport '@sanity/ui/polyfills'\n`
    expect(isPolyfillsImportEffective('app/sanity-ui-polyfills.tsx', content, 'next-app')).toBe(
      true,
    )
  })
})
