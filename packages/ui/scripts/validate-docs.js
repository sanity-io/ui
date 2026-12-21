#!/usr/bin/env node

import {spawnSync} from 'node:child_process'
import {existsSync, readdirSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

function validateDsdsYamlFiles() {
  const packageRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
  const docsRoot = join(packageRoot, 'docs')

  if (!existsSync(docsRoot)) {
    console.error(`validate-docs: docs directory not found: ${docsRoot}`)
    process.exit(1)
  }

  const files = getDsdsYamlFiles(docsRoot).sort()

  if (files.length === 0) {
    console.error(`validate-docs: no *.dsds.yaml files under ${docsRoot}`)
    process.exit(1)
  }

  const customArgs = process.argv.slice(2).filter((arg) => arg !== '--strict')
  const args = ['exec', 'dsds-validate', '--strict', ...customArgs, ...files]

  const result = spawnSync('pnpm', args, {
    stdio: 'inherit',
    cwd: packageRoot,
  })

  if (result.error) {
    console.error(result.error)
    process.exit(1)
  }

  process.exit(result.status ?? 1)
}

function getDsdsYamlFiles(dir) {
  const files = []

  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    const path = join(dir, entry.name)

    if (entry.isDirectory()) {
      files.push(...getDsdsYamlFiles(path))
    } else if (entry.isFile() && entry.name.endsWith('.dsds.yaml')) {
      files.push(path)
    }
  }

  return files
}

validateDsdsYamlFiles()
