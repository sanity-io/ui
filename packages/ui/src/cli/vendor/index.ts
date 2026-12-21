import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import {basename, join, relative, resolve, sep} from 'node:path'
import {performance} from 'node:perf_hooks'

import {color, fail, heading, info, success, warn} from '../log.js'
import {selfPackageRoot} from '../selfPackage.js'
import type {PackageJson} from '../types.js'
import {generateVendor, MANIFEST_FILE, type VendorManifest, type VendorOutput} from './generate.js'
import {createVendorConfig} from './options.js'

export interface VendorOptions {
  cwd: string
  dry: boolean
  check: boolean
  out?: string | undefined
  scope?: string | undefined
  prefix?: string | undefined
  name?: string | undefined
  /** Package to vendor; defaults to the package this CLI ships in. */
  packageRoot?: string | undefined
}

export function runVendor(options: VendorOptions): number {
  if (!options.out) {
    fail('vendor needs --out <dir>, the folder to write the vendored copy to')
    return 1
  }

  const outDir = resolve(options.cwd, options.out)
  const display = relative(options.cwd, outDir) || '.'
  const packageRoot = options.packageRoot ?? selfPackageRoot()

  try {
    return options.check
      ? checkVendor(outDir, display, packageRoot)
      : writeVendor(outDir, display, packageRoot, options)
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error))
    return 1
  }
}

function writeVendor(
  outDir: string,
  display: string,
  packageRoot: string,
  options: VendorOptions,
): number {
  if (!options.scope) {
    fail('vendor needs --scope <selector>, matching the element that wraps the app')
    return 1
  }

  const previous = readManifest(outDir)
  if (!previous && existsSync(outDir) && readdirSync(outDir).length > 0) {
    fail(`${display} is not empty and has no ${MANIFEST_FILE}; refusing to overwrite it`)
    return 1
  }

  const started = performance.now()
  const config = createVendorConfig(options.scope, options.prefix)
  const output = generateVendor({packageRoot, config, name: options.name ?? basename(outDir)})

  if (options.dry) {
    heading(`Would write ${output.files.size} files to ${display}`)
    for (const [file, contents] of output.files) {
      info(`  ${file.padEnd(32)} ${formatSize(Buffer.byteLength(contents))}`)
    }
    return 0
  }

  mkdirSync(outDir, {recursive: true})
  for (const file of Object.keys(previous?.files ?? {})) {
    if (!output.files.has(file)) rmSync(join(outDir, file), {force: true})
  }
  for (const [file, contents] of output.files) {
    writeFileSync(join(outDir, file), contents)
  }

  printSummary(output, display, performance.now() - started)
  return 0
}

function checkVendor(outDir: string, display: string, packageRoot: string): number {
  const manifest = readManifest(outDir)
  if (!manifest) {
    fail(`${display} has no ${MANIFEST_FILE}; run \`sanity-ui vendor\` first`)
    return 1
  }

  const upstream = JSON.parse(
    readFileSync(join(packageRoot, 'package.json'), 'utf8'),
  ) as PackageJson
  if (manifest.version !== upstream.version) {
    fail(
      `${display} was vendored from @sanity/ui@${manifest.version}, but this CLI is @sanity/ui@${upstream.version}; run \`npx @sanity/ui@${manifest.version} vendor --check\` or regenerate it`,
    )
    return 1
  }

  const output = generateVendor({
    packageRoot,
    config: createVendorConfig(manifest.scope, manifest.prefix ?? undefined),
    name: manifest.name,
  })

  const problems: string[] = []
  for (const [file, contents] of output.files) {
    const path = join(outDir, file)
    if (!existsSync(path)) problems.push(`${file} is missing`)
    else if (readFileSync(path, 'utf8') !== contents) problems.push(`${file} was modified`)
  }
  for (const file of listFiles(outDir)) {
    if (!output.files.has(file)) problems.push(`${file} is not part of the vendored output`)
  }

  if (problems.length > 0) {
    for (const problem of problems) fail(`${display}/${problem}`)
    const prefix = manifest.prefix ? ` --prefix ${manifest.prefix}` : ''
    const name = manifest.name === basename(outDir) ? '' : ` --name ${manifest.name}`
    info(
      `\nRegenerate with ${color.cyan(`npx @sanity/ui@${manifest.version} vendor --out ${display} --scope '${manifest.scope}'${prefix}${name}`)}`,
    )
    return 1
  }

  success(`${display} matches @sanity/ui@${manifest.version} (${output.files.size} files)`)
  return 0
}

function printSummary(output: VendorOutput, display: string, elapsed: number) {
  const {manifest, report} = output
  const bytes = [...output.files.values()].reduce((sum, file) => sum + Buffer.byteLength(file), 0)

  success(
    `Vendored @sanity/ui@${manifest.version} into ${display} (${output.files.size} files, ${formatSize(bytes)}) in ${Math.round(elapsed)} ms`,
  )
  info(
    `  scope      ${manifest.scope}: ${report.stylesheet.scopeBlocks} @scope blocks, ${report.stylesheet.rootSelectors} :root/html/body selectors moved to :scope`,
  )
  info(
    manifest.prefix
      ? `  prefix     sui- → ${manifest.prefix}- in class names, custom properties, keyframes, @position-try and anchor names`
      : `  prefix     none; ${report.globalNames.size} @keyframes/@position-try names and anchor names suffixed to stay unique`,
  )
  info(
    `  portals    ${report.portals} portal target(s) now render into getPortalContainer() from ./scope.js`,
  )
  if (report.stylesheet.fontFaces > 0) {
    warn(
      `${report.stylesheet.fontFaces} @font-face rules stay global: they are identical in every copy, but also apply to the host page`,
    )
  }

  heading('Next steps')
  info(
    `  1. Add ${display} as the "${manifest.name}" dependency (a workspace package or file:, which also install its dependencies)`,
  )
  info(`  2. Import "${manifest.name}/styles.css" instead of "@sanity/ui/styles.css"`)
  info(`  3. Spread scopeProps from "${manifest.name}/scope" onto the element that wraps the app`)
  info(
    `  4. Keep ${display} out of formatters and linters, and run ${color.cyan(`npx @sanity/ui@${manifest.version} vendor --check --out ${display}`)} in CI`,
  )
}

function readManifest(outDir: string): VendorManifest | null {
  const path = join(outDir, MANIFEST_FILE)
  if (!existsSync(path)) return null
  return JSON.parse(readFileSync(path, 'utf8')) as VendorManifest
}

function listFiles(dir: string): string[] {
  return (readdirSync(dir, {recursive: true}) as string[])
    .filter((file) => statSync(join(dir, file)).isFile())
    .map((file) => file.split(sep).join('/'))
}

function formatSize(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} kB`
}
