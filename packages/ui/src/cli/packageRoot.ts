import {fileURLToPath} from 'node:url'

/** Directory containing `@sanity/ui`'s package.json (works from `src/cli` and `dist/cli`). */
export function readPackageRoot(): string {
  return fileURLToPath(new URL('../../', import.meta.url))
}
