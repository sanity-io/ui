import {existsSync, readFileSync, writeFileSync} from 'node:fs'
import {join} from 'node:path'

import type {Framework} from './types.js'

export const CONFIG_FILE = 'sanity-ui.json'

export interface CssConfig {
  scope?: string
  out?: string
  input?: string
  theme?: string
}

export interface SanityUiConfig {
  $schema: string
  framework: Framework
  entry: string
  css?: CssConfig
}

export function readConfig(cwd: string): SanityUiConfig | null {
  const file = join(cwd, CONFIG_FILE)
  if (!existsSync(file)) {
    return null
  }

  return JSON.parse(readFileSync(file, 'utf8')) as SanityUiConfig
}

/**
 * Builds the sanity-ui.json contents: a small record of the detected setup
 * (framework, entry) written to the project root for tooling to read.
 */
export function buildConfig({
  framework,
  entry,
}: {
  framework: Framework
  entry: string
}): SanityUiConfig {
  return {
    $schema: 'https://sanity-ui.sanity.dev/schema.json',
    framework,
    entry,
  }
}

export function configExists(cwd: string): boolean {
  return existsSync(join(cwd, CONFIG_FILE))
}

export function writeConfig(
  cwd: string,
  config: SanityUiConfig,
  {dryRun = false} = {},
): {file: string; wrote: boolean} {
  const file = join(cwd, CONFIG_FILE)
  if (!dryRun) writeFileSync(file, `${JSON.stringify(config, null, 2)}\n`)
  return {file, wrote: !dryRun}
}
