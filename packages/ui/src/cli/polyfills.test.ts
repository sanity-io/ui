import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

import {afterEach, beforeEach, describe, expect, it} from 'vitest'

import {
  hasPolyfillsInAstroClientScript,
  hasPolyfillsInAstroFrontmatter,
  inspectPolyfillsEffective,
  isPolyfillsImportEffective,
  nextPolyfillsWrapperFilename,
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
    const wrapperName = nextPolyfillsWrapperFilename('app/layout.tsx')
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
    expect(existsSync(join(dir, 'app', wrapperName))).toBe(true)
    const layout = readFileSync(join(dir, 'app/layout.tsx'), 'utf8')
    expect(layout).not.toMatch(/^\s*import\s+['"]@sanity\/ui\/polyfills['"]/m)
    expect(layout).toContain('<SanityUiPolyfills />')
    const wrapper = readFileSync(join(dir, 'app', wrapperName), 'utf8')
    expect(wrapper).toContain(`'use client'`)
    expect(wrapper).toContain(`import '@sanity/ui/polyfills'`)
  })

  it('uses a JSX wrapper for javascript layouts', () => {
    write('app/layout.jsx', `export default function RootLayout({children}) { return children }\n`)
    wirePolyfills(dir, {framework: 'next-app', entry: 'app/layout.jsx', exists: true})
    expect(existsSync(join(dir, 'app', 'sanity-ui-polyfills.jsx'))).toBe(true)
  })

  it('inserts polyfills after use client when the layout is a client module', () => {
    write(
      'app/layout.tsx',
      `// @ts-nocheck\n'use client'\n\nexport default function RootLayout() { return null }\n`,
    )
    wirePolyfills(dir, {framework: 'next-app', entry: 'app/layout.tsx', exists: true})
    const layout = readFileSync(join(dir, 'app/layout.tsx'), 'utf8')
    expect(layout.indexOf(`'use client'`)).toBeLessThan(layout.indexOf(`@sanity/ui/polyfills`))
  })

  it('does not split a multiline import when mounting the wrapper', () => {
    write(
      'app/layout.tsx',
      `import {\n  Metadata,\n} from 'next'\n\nexport default function RootLayout() { return null }\n`,
    )
    wirePolyfills(dir, {framework: 'next-app', entry: 'app/layout.tsx', exists: true})
    const layout = readFileSync(join(dir, 'app/layout.tsx'), 'utf8')
    expect(layout).toContain(`} from 'next'\nimport {SanityUiPolyfills}`)
    expect(layout).not.toMatch(/import \{\nimport \{SanityUiPolyfills\}/)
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

  it('detects a bundled script without frontmatter', () => {
    const content = `<script>\n  import '@sanity/ui/polyfills'\n</script>\n<p>hi</p>\n`
    expect(hasPolyfillsInAstroClientScript(content)).toBe(true)
  })

  it('ignores inline astro scripts', () => {
    const content = `---\n---\n<script is:inline>\n  import '@sanity/ui/polyfills'\n</script>\n`
    expect(hasPolyfillsInAstroClientScript(content)).toBe(false)
  })
})

describe('inspectPolyfillsEffective', () => {
  let dir: string
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'sui-polyfills-inspect-'))
  })
  afterEach(() => {
    rmSync(dir, {recursive: true, force: true})
  })

  it('rejects astro frontmatter-only imports', () => {
    const content = `---\nimport '@sanity/ui/polyfills'\n---\n`
    expect(isPolyfillsImportEffective('src/layouts/Layout.astro', content, 'astro')).toBe(false)
  })

  it('treats a client wrapper as effective outside Next App Router', () => {
    const content = `'use client'\nimport '@sanity/ui/polyfills'\n`
    expect(isPolyfillsImportEffective('src/sanity-ui-polyfills.tsx', content, 'vite')).toBe(true)
    expect(isPolyfillsImportEffective('app/sanity-ui-polyfills.tsx', content, 'next-app')).toBe(
      false,
    )
  })

  it('accepts use client after a leading comment', () => {
    const content = `// @ts-nocheck\n'use client'\nimport '@sanity/ui/polyfills'\n`
    expect(isPolyfillsImportEffective('app/providers.tsx', content, 'next-app')).toBe(true)
  })

  it('detects use client after a next-line comment', () => {
    const content = `// eslint-disable-next-line import/no-unassigned-import\n'use client'\n`
    expect(
      isPolyfillsImportEffective(
        'app/layout.tsx',
        `${content}\nimport '@sanity/ui/polyfills'\n`,
        'next-app',
      ),
    ).toBe(true)
  })

  it('prefers a client import when a server-only import is found first', () => {
    mkdirSync(join(dir, 'app'), {recursive: true})
    writeFileSync(
      join(dir, 'app/layout.tsx'),
      `import '@sanity/ui/polyfills'\nimport {SanityUiPolyfills} from './sanity-ui-polyfills'\n<body><SanityUiPolyfills /></body>\n`,
    )
    writeFileSync(
      join(dir, 'app/sanity-ui-polyfills.tsx'),
      `'use client'\nimport '@sanity/ui/polyfills'\nexport function SanityUiPolyfills() { return null }\n`,
    )
    const result = inspectPolyfillsEffective(dir, 'app/layout.tsx', 'next-app')
    expect(result.effective).toBe(true)
  })

  it('does not treat an unmounted wrapper as effective', () => {
    mkdirSync(join(dir, 'app'), {recursive: true})
    writeFileSync(
      join(dir, 'app/layout.tsx'),
      `export default function RootLayout() { return null }\n`,
    )
    writeFileSync(
      join(dir, 'app/sanity-ui-polyfills.tsx'),
      `'use client'\nimport '@sanity/ui/polyfills'\nexport function SanityUiPolyfills() { return null }\n`,
    )
    const result = inspectPolyfillsEffective(dir, 'app/layout.tsx', 'next-app')
    expect(result.imported).toBe(true)
    expect(result.effective).toBe(false)
  })
})
