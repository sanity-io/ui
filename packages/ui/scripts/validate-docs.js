#!/usr/bin/env node

import {spawnSync} from 'node:child_process'
import {existsSync, readdirSync} from 'node:fs'
import {dirname, join, relative} from 'node:path'
import {fileURLToPath} from 'node:url'

const RESERVED_ARGS = new Set(['--strict', '--json'])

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

  const fileArgs = files.map((file) => relative(packageRoot, file))
  const customArgs = process.argv.slice(2).filter((arg) => !RESERVED_ARGS.has(arg))
  const args = ['exec', 'dsds-validate', '--strict', '--json', ...customArgs, ...fileArgs]

  const result = spawnSync('pnpm', args, {
    cwd: packageRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })

  if (result.error) {
    console.error(result.error)
    process.exit(1)
  }

  if (result.stderr) {
    process.stderr.write(result.stderr)
  }

  const stdout = result.stdout?.trim()

  if (!stdout) {
    console.error('validate-docs: dsds-validate produced no output')
    process.exit(result.status ?? 1)
  }

  let report

  try {
    report = JSON.parse(stdout)
  } catch {
    console.error('validate-docs: could not parse dsds-validate --json output:\n')
    console.error(stdout)
    process.exit(1)
  }

  printReport(report)
  process.exit(report.ok ? 0 : 1)
}

function printReport(report) {
  if (report.ok) {
    const check = printColor('✓', process.stdout)
    process.stdout.write(`${check} ${report.summary.files} DSDS file(s) passed (--strict)\n`)
    return
  }

  const failed = report.files.filter((file) => !file.ok)

  console.error(
    `DSDS validation failed (--strict): ${report.summary.errors} error(s), ${report.summary.warnings} warning(s) in ${failed.length} of ${report.summary.files} file(s)\n`,
  )

  const severityRank = {error: 0, warning: 1}

  for (const fileResult of failed) {
    console.error(fileResult.file)

    const findings = [...fileResult.findings].sort(
      (a, b) =>
        (severityRank[a.severity] ?? 2) - (severityRank[b.severity] ?? 2) ||
        (a.pointer ?? '').localeCompare(b.pointer ?? ''),
    )

    for (const finding of findings) {
      const rule = finding.rule ? `[${finding.rule}] ` : ''
      const where = finding.pointer ? finding.pointer : '/'
      const severity = `${printColor(finding.severity === 'error' ? '✗' : '!', process.stderr)} `
      const message = finding.message
        ? finding.message.charAt(0).toUpperCase() + finding.message.slice(1)
        : ''

      console.error(`${severity}${rule}${where}`)
      console.error(`   ${message}${finding.fix ? `. ${finding.fix}` : ''}`)
    }

    console.error('')
  }
}

function printColor(text, stream) {
  if (!stream.isTTY) {
    return text
  }

  let colorCode

  if (text === '✗') {
    colorCode = '31'
  }

  if (text === '✓') {
    colorCode = '32'
  }

  if (text === '!') {
    colorCode = '33'
  }

  return `\u001b[${colorCode}m${text}\u001b[0m`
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
