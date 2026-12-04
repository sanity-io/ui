import { List } from '@sanity/ui'

// ✓ — meaningful image: item has no adjacent text describing it
export function Correct1() {
  return (
    <List.ItemImage src="/user.jpg" alt="Jane Doe" />
  )
}

// ✓ — decorative: adjacent title already describes the item
export function Correct2() {
  return (
    <List.ItemImage src="/thumb.jpg" alt="" />
  )
}

// ✗ — do not override dimensions
export function Wrong() {
  return (
    <List.ItemImage src="/thumb.jpg" alt="" style={{ width: 80, height: 80 }} />
  )
}
