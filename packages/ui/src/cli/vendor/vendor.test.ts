import {createHash} from 'node:crypto'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

import postcss, {type AtRule, type Node, type Root} from 'postcss'
import ts from 'typescript'
import {afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi} from 'vitest'

import {selfPackageRoot} from '../selfPackage.js'
import {MANIFEST_FILE, type VendorManifest} from './generate.js'
import {runVendor} from './index.js'
import {createVendorConfig, PORTAL_ATTRIBUTE} from './options.js'

const packageRoot = selfPackageRoot()

const CONSUMER = `import 'ui5/polyfills'
import 'ui5/styles.css'

import {Button, type ButtonProps, Card, Popover, Text} from 'ui5'
import {getPortalContainer, scopeProps, scopeSelector} from 'ui5/scope'

const selector: '.ui5-app' = scopeSelector
const container: HTMLElement = getPortalContainer()

export function App(props: ButtonProps) {
  return (
    <div {...scopeProps} data-selector={selector} data-container={container.tagName}>
      <Card density="loose" tone="suggest">
        <Text size={1}>Vendored</Text>
        <Button {...props} text="A" />
        <Popover>
          <Popover.Trigger>
            <Button text="Open" />
          </Popover.Trigger>
          <Popover.Content portal>Content</Popover.Content>
        </Popover>
      </Card>
    </div>
  )
}
`

const SECOND_COPY = `import 'ui5b/styles.css'

import {Button} from 'ui5b'
import {scopeProps} from 'ui5b/scope'

export function AppB() {
  return (
    <div {...scopeProps}>
      <Button text="B" tone="critical" />
    </div>
  )
}
`

function typeCheck(dir: string, files: Record<string, string>, skipLibCheck = false): string[] {
  for (const [file, contents] of Object.entries(files)) writeFileSync(join(dir, file), contents)
  const program = ts.createProgram({
    rootNames: Object.keys(files).map((file) => join(dir, file)),
    options: {
      strict: true,
      exactOptionalPropertyTypes: true,
      noUncheckedIndexedAccess: true,
      noPropertyAccessFromIndexSignature: true,
      skipLibCheck,
      noEmit: true,
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      target: ts.ScriptTarget.ES2022,
      lib: ['lib.es2023.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
      types: [],
      // The second copy is wired through an alias instead of a linked package
      paths: {'ui5b': [join(dir, '../ui5b/index.d.ts')], 'ui5b/*': [join(dir, '../ui5b/*')]},
    },
  })
  return ts
    .getPreEmitDiagnostics(program)
    .filter(
      (diagnostic) => !diagnostic.file || diagnostic.file.fileName.startsWith(join(dir, '..')),
    )
    .map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
}

function globalNames(root: Root): string[] {
  const names: string[] = []
  root.walkAtRules(/^(keyframes|position-try)$/, (atRule) => {
    names.push(atRule.params)
  })
  return names
}

function classNames(root: Root): Set<string> {
  const names = new Set<string>()
  root.walkRules((rule) => {
    for (const [, name] of rule.selector.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) names.add(name!)
  })
  return names
}

function customProperties(root: Root): Set<string> {
  const names = new Set<string>()
  root.walkDecls(/^--/, (decl) => {
    names.add(decl.prop)
  })
  return names
}

function scopeParams(scope: string, prefix?: string): string {
  return `(${scope}, ${createVendorConfig(scope, prefix).portalSelector})`
}

function scopes(root: Root): Set<string> {
  const found = new Set<string>()
  root.walkRules((rule) => {
    let scope: string | undefined
    for (let parent: Node | undefined = rule.parent; parent; parent = parent.parent) {
      if (parent.type === 'atrule' && (parent as AtRule).name.endsWith('keyframes')) return
      if (parent.type === 'atrule' && (parent as AtRule).name === 'scope')
        scope = (parent as AtRule).params
    }
    found.add(scope ?? 'unscoped')
  })
  return found
}

describe.runIf(existsSync(join(packageRoot, 'dist/index.js')))('runVendor', () => {
  let dir: string
  let output: string

  const vendor = (
    out: string,
    options: {scope?: string; prefix?: string; name?: string; check?: boolean} = {},
  ) => runVendor({cwd: dir, dry: false, check: false, out, ...options})
  const read = (file: string) => readFileSync(join(dir, file), 'utf8')
  const css = (out: string) => postcss.parse(read(`${out}/styles.css`))

  beforeAll(() => {
    // Inside the package's node_modules, so the vendored copies resolve react, clsx and the rest
    mkdirSync(join(packageRoot, 'node_modules/.cache'), {recursive: true})
    dir = mkdtempSync(join(packageRoot, 'node_modules/.cache/sanity-ui-vendor-'))
    vi.spyOn(process.stdout, 'write').mockImplementation(() => true)
    expect(vendor('ui5', {scope: '.ui5-app'})).toBe(0)
    expect(vendor('ui5b', {scope: '[data-ui5="b"]', prefix: 'ui5b'})).toBe(0)
    expect(vendor('ui5c', {scope: '.ui5-c'})).toBe(0)
    vi.restoreAllMocks()
  })

  afterAll(() => {
    rmSync(dir, {recursive: true, force: true})
  })

  beforeEach(() => {
    output = ''
    vi.spyOn(process.stdout, 'write').mockImplementation((chunk) => {
      output += String(chunk)
      return true
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('writes a manifest that hashes every file, each with a generated header', () => {
    const manifest = JSON.parse(read(`ui5/${MANIFEST_FILE}`)) as VendorManifest
    const version = (
      JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8')) as {version: string}
    ).version
    expect(manifest).toMatchObject({
      generatedBy: '@sanity/ui',
      version,
      scope: '.ui5-app',
      prefix: null,
      name: 'ui5',
    })
    expect(readdirSync(join(dir, 'ui5')).sort()).toEqual(
      [...Object.keys(manifest.files), MANIFEST_FILE].sort(),
    )

    for (const [file, hash] of Object.entries(manifest.files)) {
      const contents = read(`ui5/${file}`)
      expect(createHash('sha256').update(contents).digest('hex')).toBe(hash)
      if (!file.endsWith('.json')) {
        expect(contents).toMatch(
          new RegExp(
            `^/\\*\\*\\n \\* @generated by \`sanity-ui vendor\` from @sanity/ui@${version.replaceAll('.', '\\.')} \\(scope \\.ui5-app\\)\\. Do not edit\\.`,
          ),
        )
      }
    }
  })

  it('exports the same API as the package it was vendored from', async () => {
    const vendored = (await import(pathToFileURL(join(dir, 'ui5/index.js')).href)) as Record<
      string,
      unknown
    >
    const upstream = (await import(
      pathToFileURL(join(packageRoot, 'dist/index.js')).href
    )) as Record<string, unknown>
    expect(Object.keys(vendored).sort()).toEqual(Object.keys(upstream).sort())

    const scope = (await import(pathToFileURL(join(dir, 'ui5b/scope.js')).href)) as Record<
      string,
      unknown
    >
    expect(scope).toMatchObject({scopeSelector: '[data-ui5="b"]', scopeProps: {'data-ui5': 'b'}})
  })

  it("portals into a container that has none of the wrapper's classes or attributes", async () => {
    class FakeElement {
      attributes = new Map<string, string>()
      className = ''
      isConnected = false
      setAttribute(name: string, value: string) {
        this.attributes.set(name, value)
      }
    }
    vi.stubGlobal('document', {
      createElement: () => new FakeElement(),
      body: {
        append: (element: FakeElement) => {
          element.isConnected = true
        },
      },
    })

    try {
      const {getPortalContainer} = (await import(
        pathToFileURL(join(dir, 'ui5b/scope.js')).href
      )) as {getPortalContainer: () => FakeElement}
      const container = getPortalContainer()
      expect(container.isConnected).toBe(true)
      expect(container.className).toBe('')
      expect(container.attributes).toEqual(
        new Map([[PORTAL_ATTRIBUTE, createVendorConfig('[data-ui5="b"]', 'ui5b').hash]]),
      )
      expect(getPortalContainer()).toBe(container)

      container.isConnected = false
      expect(getPortalContainer()).not.toBe(container)
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('type-checks in a strict consumer, as a linked package', {timeout: 60_000}, () => {
    const app = join(dir, 'app')
    mkdirSync(join(app, 'node_modules'), {recursive: true})
    symlinkSync(join(dir, 'ui5'), join(app, 'node_modules/ui5'), 'dir')

    expect(typeCheck(app, {'App.tsx': CONSUMER})).toEqual([])
    expect(
      typeCheck(app, {
        'App.tsx': CONSUMER,
        'Broken.tsx': `import {Button} from 'ui5'\nexport const broken = <Button tone="nope" />\n`,
      }).join('\n'),
    ).toMatch(/"nope"/)
  })

  it(
    'type-checks two copies in one program, the second through a path alias',
    {timeout: 60_000},
    () => {
      const app = join(dir, 'app')
      const files = {'App.tsx': CONSUMER, 'AppB.tsx': SECOND_COPY}
      expect(typeCheck(app, files, true)).toEqual([])
      // Each copy augments React's CSSProperties with the same index signature, as two npm copies would
      expect(typeCheck(app, files)).toEqual([
        "Duplicate index signature for type '`--${string}`'.",
        "Duplicate index signature for type '`--${string}`'.",
      ])
    },
  )

  it(
    'keeps two scoped copies from sharing tokens, rules or global names',
    {timeout: 30_000},
    () => {
      const a = css('ui5')
      const b = css('ui5b')
      const c = css('ui5c')

      expect(scopes(a)).toEqual(new Set([scopeParams('.ui5-app')]))
      expect(scopes(b)).toEqual(new Set([scopeParams('[data-ui5="b"]', 'ui5b')]))
      expect(scopes(c)).toEqual(new Set([scopeParams('.ui5-c')]))

      // Unprefixed copies share class and custom property names, but only inside their own scope
      expect(classNames(a)).toEqual(classNames(c))
      const namesA = new Set(globalNames(a))
      for (const name of globalNames(c)) expect(namesA.has(name)).toBe(false)

      // A prefixed copy shares no names at all
      const classesA = classNames(a)
      const sharedClasses = [...classNames(b)].filter((name) => classesA.has(name))
      expect(sharedClasses.filter((name) => /sui|ui5b/.test(name))).toEqual([])
      const propertiesA = customProperties(a)
      expect([...customProperties(b)].filter((name) => propertiesA.has(name))).toEqual([
        '--interest-delay-start',
        '--interest-delay-end',
      ])
      for (const name of globalNames(b)) expect(namesA.has(name)).toBe(false)

      const anchors = (out: string) =>
        new Set(read(`${out}/index.js`).match(/--[\w-]+-anchor-[\w-]*(?=\$\{)/g))
      expect(anchors('ui5').size).toBe(1)
      expect([...anchors('ui5')].some((anchor) => anchors('ui5c').has(anchor))).toBe(false)
      expect([...anchors('ui5b')]).toEqual(['--ui5b-anchor-'])
    },
  )

  it('checks a folder against its manifest', () => {
    expect(vendor('ui5', {check: true})).toBe(0)
    expect(output).toContain('ui5 matches @sanity/ui@')

    const original = read('ui5/index.js')
    writeFileSync(join(dir, 'ui5/index.js'), `${original}// edited\n`)
    writeFileSync(join(dir, 'ui5/extra.js'), '')
    expect(vendor('ui5', {check: true})).toBe(1)
    expect(output).toContain('ui5/index.js was modified')
    expect(output).toContain('ui5/extra.js is not part of the vendored output')
    expect(output).toContain(`vendor --out ui5 --scope '.ui5-app'`)

    writeFileSync(join(dir, 'ui5/index.js'), original)
    rmSync(join(dir, 'ui5/extra.js'))
    const manifest = read(`ui5/${MANIFEST_FILE}`)
    writeFileSync(
      join(dir, `ui5/${MANIFEST_FILE}`),
      manifest.replace(/"version": "[^"]+"/, '"version": "5.0.0-old"'),
    )
    expect(vendor('ui5', {check: true})).toBe(1)
    expect(output).toContain('was vendored from @sanity/ui@5.0.0-old')
    writeFileSync(join(dir, `ui5/${MANIFEST_FILE}`), manifest)
  })

  it('keeps a custom package name in the regenerate command', () => {
    expect(vendor('named', {scope: '.ui5-named', name: 'ui5-named'})).toBe(0)
    writeFileSync(join(dir, 'named/index.js'), '')
    expect(vendor('named', {check: true})).toBe(1)
    expect(output).toContain(`vendor --out named --scope '.ui5-named' --name ui5-named`)
  })

  it('regenerates over its own output, removing files it no longer generates', () => {
    const manifestPath = join(dir, `ui5c/${MANIFEST_FILE}`)
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as VendorManifest
    writeFileSync(join(dir, 'ui5c/old-chunk.js'), '')
    writeFileSync(
      manifestPath,
      JSON.stringify({...manifest, files: {...manifest.files, 'old-chunk.js': ''}}),
    )

    expect(vendor('ui5c', {scope: '.ui5-c'})).toBe(0)
    expect(existsSync(join(dir, 'ui5c/old-chunk.js'))).toBe(false)
    expect(vendor('ui5c', {check: true})).toBe(0)
  })

  it('refuses to overwrite a folder it did not generate', () => {
    mkdirSync(join(dir, 'occupied'))
    writeFileSync(join(dir, 'occupied/index.ts'), '')
    expect(vendor('occupied', {scope: '.ui5-app'})).toBe(1)
    expect(output).toContain('occupied is not empty and has no sanity-ui-vendor.json')
    expect(read('occupied/index.ts')).toBe('')
  })
})
