import {List} from '@sanity/ui'

// ✓ — meaningful image: item has no adjacent text describing it
export function Example() {
  return <List.ItemImage src="/user.jpg" alt="Jane Doe" />
}

// ✓ — decorative: adjacent title already describes the item
export function Decorative() {
  return <List.ItemImage src="/thumb.jpg" alt="" />
}

// @audit-ignore-start
// ✗ — do not override dimensions
// @audit-ignore-end
export function OverriddenSize() {
  return <List.ItemImage src="/thumb.jpg" alt="" style={{width: 80, height: 80}} />
}
