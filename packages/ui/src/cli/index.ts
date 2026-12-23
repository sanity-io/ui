import {resolve} from 'node:path'
import process from 'node:process'
import {parseArgs} from 'node:util'

import {runCssBuild} from './css-build.js'
import {runDoctor} from './doctor.js'
import {runInit} from './init.js'
import {color, fail, info} from './log.js'
import {readSelfPackage} from './selfPackage.js'

const HELP = `${color.bold('@sanity/ui')} setup CLI

${color.bold('Usage')}
  npx @sanity/ui@alpha <command> [options]

${color.bold('Commands')}
  init      Scaffold a correct Sanity UI install (deps, polyfills, stylesheet, tsconfig)
  doctor    Check an existing setup and report fixes
  css       Build scoped CSS from the published stylesheet (see: css build)

${color.bold('Options')}
  --dry        Print the plan and exit without changing anything (init, css build)
  --yes, -y    Accept every prompt with its default (non-interactive)
  --cwd <dir>  Run against another directory (default: current directory)
  --version    Print the CLI version
  --help, -h   Show this help

${color.bold('css build')}
  --scope <selector>   Wrapper selector (e.g. "#sanity-embed")
  --out <path>         Output CSS file (default: sanity-ui.built.css)
  --input <path>       Input CSS (default: this package's dist/styles.css)
  --theme <path>       Extra CSS appended before scoping (token overrides)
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
      version: {type: 'boolean', default: false},
      help: {type: 'boolean', short: 'h', default: false},
      scope: {type: 'string'},
      out: {type: 'string'},
      input: {type: 'string'},
      theme: {type: 'string'},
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
    case 'css': {
      const subcommand = positionals[1]
      if (subcommand !== 'build') {
        fail(subcommand ? `Unknown css command: ${subcommand}` : 'Missing css subcommand')
        info('Usage: npx @sanity/ui css build --scope "<selector>" --out <path>')
        return 1
      }
      return runCssBuild({
        cwd: options.cwd,
        dry: options.dry,
        scope: values.scope,
        out: values.out,
        input: values.input,
        theme: values.theme,
      })
    }
    default:
      fail(`Unknown command: ${command}`)
      info(HELP)
      return 1
  }
}
