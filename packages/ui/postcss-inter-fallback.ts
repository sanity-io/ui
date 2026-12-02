import type {PluginCreator} from 'postcss'

const INTER_THEN_FAMILY = /\bInter,\s*/

/**
 * Puts the 'Inter Fallback' face (see `src/css/global/font-face.css`) right after Inter in every
 * font stack, including the typography tokens that carry the stack inside a `font` shorthand.
 */
const creator: PluginCreator<void> = () => ({
  postcssPlugin: 'postcss-inter-fallback',
  Declaration(decl) {
    if (decl.value.includes('Inter Fallback')) {
      return
    }

    decl.value = decl.value.replace(INTER_THEN_FAMILY, "Inter, 'Inter Fallback', ")
  },
})

creator.postcss = true

export default creator
