import {tombstone} from '../helpers/tombstone'

/** @beta */
export type ArrayPropPrimitive = string | number | boolean | undefined | null

/**
 * @deprecated instead of `useArrayProp(width)` use `Array.isArray(width) ? width : [width]` instead
 * @beta
 */
export const useArrayProp = /* @__PURE__ */ tombstone(
  '`useArrayProp` was removed in @sanity/ui v4. Use `Array.isArray(value) ? value : [value]` instead.',
)
