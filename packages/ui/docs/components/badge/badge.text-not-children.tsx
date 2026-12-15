import {Badge} from '@sanity/ui'

// ✗ <Badge><span>Draft</span></Badge>, which skips the text prop and its sizing
// ✓ set the label with the text prop
export function Example() {
  return <Badge text="Draft" />
}
