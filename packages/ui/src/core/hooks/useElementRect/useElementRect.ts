import {tombstone} from '../../helpers/tombstone'

/**
 * Subscribe to the rect of a DOM element.
 * @beta
 *
 * @deprecated Use `useElementSize` instead
 */
export const useElementRect = /* @__PURE__ */ tombstone(
  '`useElementRect` was removed in @sanity/ui v4. Use `useElementSize` instead.',
)
