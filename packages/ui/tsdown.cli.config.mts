import {defineConfig, type UserConfig} from 'tsdown'

// The CLI is bundled so the CSS tooling `vendor` uses (postcss, postcss-selector-parser)
// ships inside it instead of becoming a runtime dependency of the library.
const config: UserConfig = defineConfig({
  entry: {index: './src/cli/index.ts', log: './src/cli/log.ts'},
  outDir: 'dist/cli',
  tsconfig: 'tsconfig.cli.json',
  platform: 'node',
  format: 'esm',
  fixedExtension: false,
  dts: false,
  sourcemap: false,
  deps: {
    onlyBundle: [
      'cssesc',
      'nanoid',
      'picocolors',
      'postcss',
      'postcss-selector-parser',
      'source-map-js',
      'util-deprecate',
    ],
  },
})

export default config
