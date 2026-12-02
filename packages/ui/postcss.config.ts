import path from 'node:path'

import autoprefixer from 'autoprefixer'
import cssnano from 'cssnano'
import type {AcceptedPlugin} from 'postcss'
import postcssImport from 'postcss-import'
import prefixer from 'postcss-prefix-selector'

import breakpoints from './postcss-breakpoints'
import interFallback from './postcss-inter-fallback'
import {suffixSelectors} from './postcss-suffix-selectors'
import {HASH} from './src/version'

const config = {
  plugins: [
    postcssImport({
      path: [path.relative(process.cwd(), '../')],
    }),
    interFallback,
    prefixer({
      prefix: HASH,
      transform: suffixSelectors,
    } as Parameters<typeof prefixer>[0]),
    breakpoints,
    autoprefixer,
    ...(process.env['NODE_ENV'] === 'production'
      ? [
          cssnano({
            preset: 'default',
          }),
        ]
      : []),
  ] as AcceptedPlugin[],
}

export default config
