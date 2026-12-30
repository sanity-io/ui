import {resolve} from 'node:path'
import process from 'node:process'
import {parseArgs} from 'node:util'

import {runDoctor} from './doctor.js'
import {runInit} from './init.js'
import {color, fail, info} from './log.js'
import {readSelfPackage} from './selfPackage.js'
import {runVendor} from './vendor/index.js'

const HELP = `${color.bold('@sanity/ui')} setup CLI

${color.bold('Usage')}
  npx @sanity/ui@alpha <command> [options]

${color.bold('Commands')}
  init      Scaffold a correct Sanity UI install (deps, polyfills, stylesheet, tsconfig)
  doctor    Check an existing setup and report fixes
  vendor    Copy this version into a folder, scoped to an app-wrapper selector, so
            several versions can share a page

${color.bold('Options')}
  --dry        Print the plan and exit without changing anything (init, vendor)
  --yes, -y    Accept every prompt with its default (non-interactive)
  --cwd <dir>  Run against another directory (default: current directory)
  --version    Print the CLI version
  --help, -h   Show this help

${color.bold('Vendor options')}
  --out <dir>          Folder to write the vendored copy to
  --scope <selector>   Classes and attributes of the app wrapper, e.g. .ui5-app or '[data-ui5]'
  --prefix <prefix>    Also rename sui- class names and --sui- custom properties
  --name <name>        package.json name of the vendored folder (default: folder name)
  --check              Verify the folder against its manifest instead of writing it
`

/**
 * Parses arguments and dispatches to a command. `parseArgs` runs in strict mode,
 * so an unknown flag throws from here and is caught by the bin wrapper. Exit
 * codes: 0 on success or an explicit `--help`, 1 on misuse (no or unknown command).
 */
export async function main(argv: string[]): Promise<number> {
  const {values, positionals} = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      dry: {type: 'boolean', default: false},
      yes: {type: 'boolean', short: 'y', default: false},
      cwd: {type: 'string'},
      out: {type: 'string'},
      scope: {type: 'string'},
      prefix: {type: 'string'},
      name: {type: 'string'},
      check: {type: 'boolean', default: false},
      version: {type: 'boolean', default: false},
      help: {type: 'boolean', short: 'h', default: false},
    },
  })

  if (values.version) {
    info(readSelfPackage().version ?? 'unknown')
    return 0
  }

  const command = positionals[0]

  if (values.help) {
    info(HELP)
    return 0
  }
  if (!command) {
    info(HELP)
    return 1
  }

  const options = {
    dry: values.dry ?? false,
    yes: values.yes ?? false,
    cwd: values.cwd ? resolve(process.cwd(), values.cwd) : process.cwd(),
  }

  switch (command) {
    case 'init':
      return runInit(options)
    case 'doctor':
      return runDoctor(options)
    case 'vendor':
      return runVendor({
        ...options,
        check: values.check ?? false,
        out: values.out,
        scope: values.scope,
        prefix: values.prefix,
        name: values.name,
      })
    default:
      fail(`Unknown command: ${command}`)
      info(HELP)
      return 1
  }
}
