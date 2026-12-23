import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

import {afterEach, beforeEach, describe, expect, it} from 'vitest'

import {buildScopedCss, runCssBuild} from './css-build.js'

describe('buildScopedCss', () => {
  let dir: string

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'sui-css-build-'))
  })

  afterEach(() => {
    rmSync(dir, {recursive: true, force: true})
  })

  it('scopes a stylesheet and rewrites :root', async () => {
    const input = join(dir, 'styles.css')
    writeFileSync(input, ':root{--sui-a:1}.sui-p1{color:red}')

    const css = await buildScopedCss({scope: '#embed', input})
    expect(css).toContain('#embed{--sui-a:1}')
    expect(css).toContain('#embed .sui-p1{color:red}')
    expect(css).not.toContain(':root{')
  })
})

describe('runCssBuild', () => {
  let dir: string
  let input: string

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'sui-css-build-cli-'))
    input = join(dir, 'styles.css')
    writeFileSync(input, ':root{--x:1}')
  })

  afterEach(() => {
    rmSync(dir, {recursive: true, force: true})
  })

  it('writes scoped CSS to --out', async () => {
    const out = join(dir, 'out', 'built.css')
    const code = await runCssBuild({
      cwd: dir,
      scope: '#widget',
      out,
      input,
    })

    expect(code).toBe(0)
    const css = readFileSync(out, 'utf8')
    expect(css).toBe('#widget{--x:1}')
  })
})
