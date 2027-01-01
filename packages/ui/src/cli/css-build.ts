import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {dirname, isAbsolute, join, resolve} from 'node:path'

import postcss from 'postcss'

import {readConfig} from './config.js'
import {scope} from './css/scope.js'
import {fail, info, success} from './log.js'
import {readPackageRoot} from './packageRoot.js'

export interface CssBuildOptions {
  cwd: string
  scope?: string | undefined
  out?: string | undefined
  input?: string | undefined
  theme?: string | undefined
  dry?: boolean | undefined
}

const DEFAULT_OUT = 'sanity-ui.built.css'

function resolvePath(cwd: string, path: string): string {
  return isAbsolute(path) ? path : resolve(cwd, path)
}

export function resolveCssBuildPaths(options: CssBuildOptions): {
  scope: string
  out: string
  input: string
  theme: string | undefined
} {
  const fileConfig = readConfig(options.cwd)?.css

  const scopeSelector = options.scope ?? fileConfig?.scope
  if (!scopeSelector?.trim()) {
    throw new Error('Missing scope selector. Pass --scope or set css.scope in sanity-ui.json.')
  }

  const out = resolvePath(options.cwd, options.out ?? fileConfig?.out ?? DEFAULT_OUT)
  const packageRoot = readPackageRoot()
  const input = options.input
    ? resolvePath(options.cwd, options.input)
    : fileConfig?.input
      ? resolvePath(options.cwd, fileConfig.input)
      : join(packageRoot, 'dist/styles.css')

  const theme =
    options.theme !== undefined
      ? resolvePath(options.cwd, options.theme)
      : fileConfig?.theme
        ? resolvePath(options.cwd, fileConfig.theme)
        : undefined

  return {scope: scopeSelector.trim(), out, input, theme}
}

export async function buildScopedCss({
  scope: scopeSelector,
  input,
  theme,
}: {
  scope: string
  input: string
  theme?: string | undefined
}): Promise<string> {
  if (!existsSync(input)) {
    throw new Error(
      `Input stylesheet not found: ${input}. Build @sanity/ui first so dist/styles.css exists.`,
    )
  }

  let css = readFileSync(input, 'utf8')

  if (theme) {
    if (!existsSync(theme)) {
      throw new Error(`Theme file not found: ${theme}`)
    }
    css = `${css}\n${readFileSync(theme, 'utf8')}`
  }

  const result = await postcss([scope({selector: scopeSelector})]).process(css, {from: input})
  return result.css
}

export async function runCssBuild(options: CssBuildOptions): Promise<number> {
  try {
    const paths = resolveCssBuildPaths(options)

    if (options.dry) {
      info(
        `Would scope ${paths.input} → ${paths.out} under ${paths.scope}${paths.theme ? ` (+ theme ${paths.theme})` : ''}`,
      )
      return 0
    }

    const css = await buildScopedCss(paths)
    mkdirSync(dirname(paths.out), {recursive: true})
    writeFileSync(paths.out, css)

    success(`Wrote ${paths.out} (${css.length} bytes, scope ${paths.scope})`)
    return 0
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error))
    return 1
  }
}
