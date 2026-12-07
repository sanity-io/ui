/**
 * Exports that moved out of the root entry point in v4, and the APIs v4 removed, are typed as
 * `Tombstone<Message>` (`src/core/helpers/tombstone.ts`), so that using one fails type checking
 * with a message that names it and what to use instead. As `never` their errors didn't say where
 * they went, and passing one as a value or a callback didn't fail at all.
 *
 * Every tombstone declared in `src/` is checked: each use below must fail `tsc` with its message,
 * and an export that moved must type-check when imported from the entry point its message names.
 * Components and hooks also have runtime stand-ins that throw the message when React renders or
 * calls them; any other tombstoned value has no runtime export, so bundlers report it as missing.
 */
import {spawnSync} from 'node:child_process'
import fs from 'node:fs'
import {createRequire} from 'node:module'
import path from 'node:path'

import type {ComponentType} from 'react'
import {renderToString} from 'react-dom/server'
import {expect, test} from 'vitest'

import * as root from '../src/exports/index'

const UI_DIR = path.resolve(import.meta.dirname, '..')

interface TombstoneDeclaration {
  kind: 'value' | 'type'
  name: string
  message: string
  movedTo: string | undefined
  standIn: boolean
}

function findTombstones(): TombstoneDeclaration[] {
  const declaration =
    /export (?:declare )?(const|type) (\w+)(?:: |\s*=\s*)(\/\* @__PURE__ \*\/ tombstone\(|Tombstone<)\s*'([^']+)'/g
  const srcDir = path.join(UI_DIR, 'src')

  return fs
    .readdirSync(srcDir, {recursive: true, encoding: 'utf8'})
    .filter((file) => /\.tsx?$/.test(file))
    .flatMap((file) =>
      Array.from(fs.readFileSync(path.join(srcDir, file), 'utf8').matchAll(declaration)),
    )
    .map(([, kind, name, form, message]) => ({
      kind: kind === 'const' ? 'value' : 'type',
      name,
      message,
      movedTo: /Import it from `(@sanity\/ui\/[\w-]+)`/.exec(message)?.[1],
      standIn: form !== 'Tombstone<',
    }))
}

const tombstones = findTombstones()

function messageOf(name: string): string {
  const tombstone = tombstones.find((candidate) => candidate.name === name)
  if (!tombstone) throw new Error(`\`${name}\` is not a tombstone`)
  return tombstone.message
}

function typeCheck(files: Record<string, string>): Map<string, string[]> {
  const dir = fs.mkdtempSync(path.join(UI_DIR, '.tombstones-'))

  try {
    for (const [name, contents] of Object.entries(files)) {
      fs.writeFileSync(path.join(dir, name), contents)
    }
    fs.writeFileSync(
      path.join(dir, 'tsconfig.json'),
      JSON.stringify({
        extends: '../tsconfig.json',
        compilerOptions: {noEmit: true},
        include: ['../typings', ...Object.keys(files)],
      }),
    )

    const tsc = path.join(
      path.dirname(createRequire(import.meta.url).resolve('typescript/package.json')),
      'bin/tsc',
    )
    const {stdout} = spawnSync(
      process.execPath,
      [tsc, '-p', path.join(dir, 'tsconfig.json'), '--pretty', 'false'],
      {cwd: dir, encoding: 'utf8'},
    )

    // `file(line,col): error TSxxxx: …` followed by indented elaboration lines
    const errors = new Map<string, string[]>()
    let current: string[] | undefined
    for (const line of stdout.split('\n')) {
      const match = /^(.+)\((\d+),\d+\): error TS\d+: /.exec(line)
      if (match) {
        const key = `${path.relative(dir, path.resolve(dir, match[1]))}:${match[2]}`
        current = [...(errors.get(key) ?? []), line]
        errors.set(key, current)
      } else if (current && line.startsWith(' ')) {
        current[current.length - 1] += `\n${line}`
      }
    }
    return errors
  } finally {
    fs.rmSync(dir, {recursive: true, force: true})
  }
}

test('finds the tombstones', () => {
  expect(tombstones.map(({name}) => name)).toEqual(
    expect.arrayContaining(['Tooltip', 'Popover', 'useToast', 'MenuButton', 'TooltipProps']),
  )
  expect(tombstones.filter(({movedTo}) => !movedTo).map(({name}) => name)).toEqual(
    expect.arrayContaining(['useClickOutside', 'ConditionalWrapper']),
  )
})

test('every use of a tombstone fails type checking with its message', {timeout: 60_000}, () => {
  const lines = [
    "import {type ComponentType, useCallback, useContext} from 'react'",
    `import {${tombstones.map(({kind, name}) => (kind === 'type' ? `type ${name}` : name)).join(', ')}} from '@sanity/ui'`,
  ]
  const uses: {line: number; code: string; message: string}[] = []
  function use(code: string, message: string) {
    lines.push(`export const _${lines.length} = ${code}`)
    uses.push({line: lines.length, code, message})
  }

  for (const {kind, name, message} of tombstones) {
    if (kind === 'value') {
      if (/^[A-Z]/.test(name)) {
        use(`<${name} />`, message)
        use(`new ${name}()`, message)
      }
      use(`${name}()`, message)
      use(`{icon: ${name}} satisfies {icon: ComponentType}`, message)
      use(`${name} satisfies Function`, message)
      use(`() => useCallback(${name}, [])`, message)
      use(`setTimeout(${name}, 1)`, message)
      use(`Promise.resolve().finally(${name})`, message)
    } else {
      use(`{} satisfies ${name}`, message)
      use(`(value: ${name}) => value.key`, message)
    }
  }
  use(`<Tooltip content="Hello"><span /></Tooltip>`, messageOf('Tooltip'))
  use(`useToast().push({title: 'Saved'})`, messageOf('useToast'))
  use(`useClickOutside(() => {}, [])`, messageOf('useClickOutside'))
  use(`() => useContext(TooltipDelayGroupContext)`, messageOf('TooltipDelayGroupContext'))
  use(`{title: 'Saved'} satisfies ToastParams`, messageOf('ToastParams'))
  use(`(props: PopoverProps) => props.open`, messageOf('PopoverProps'))

  const moved = tombstones.filter(({movedTo}) => movedTo)
  const errors = typeCheck({
    'uses.tsx': `${lines.join('\n')}\n`,
    'movedTo.ts': moved
      .map(({name, movedTo}) => `export type {${name}} from '${movedTo}'\n`)
      .join(''),
  })

  for (const {line, code, message} of uses) {
    expect(errors.get(`uses.tsx:${line}`)?.join('\n') ?? '', code).toContain(message)
    errors.delete(`uses.tsx:${line}`)
  }
  expect([...errors.values()].flat(), 'unexpected type errors').toEqual([])
})

test('components and hooks throw their message when rendered or called', () => {
  for (const {name, message} of tombstones.filter(({standIn}) => standIn)) {
    const value: unknown = Reflect.get(root, name)
    if (typeof value !== 'function') throw new Error(`\`${name}\` is not a function`)

    // oxlint-disable-next-line no-unsafe-type-assertion
    const Component = value as ComponentType
    function CallHook() {
      Reflect.apply(Component, undefined, [])
      return null
    }

    expect(
      () => renderToString(name.startsWith('use') ? <CallHook /> : <Component />),
      name,
    ).toThrow(message)
  }
})

test('other tombstoned values have no runtime export', () => {
  const withoutStandIn = tombstones
    .filter(({kind, standIn}) => kind === 'value' && !standIn)
    .map(({name}) => name)

  expect(withoutStandIn).toEqual(['TooltipDelayGroupContext'])
  for (const name of withoutStandIn) expect(Object.keys(root)).not.toContain(name)
})
