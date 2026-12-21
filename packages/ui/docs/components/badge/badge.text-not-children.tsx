import {Badge} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Badge><span>Draft</span></Badge>, which skips the text prop and its sizing
// @audit-ignore-end
// ✓ set the label with the text prop
export function Example() {
  return <Badge text="Draft" />
}
