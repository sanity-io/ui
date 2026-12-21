import {Card, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Card style={{ padding: 16, borderRadius: 6 }}>
// @audit-ignore-end
// ✓ density sets padding and border-radius
export function Example() {
  return (
    <Card density="regular">
      <Text>Content</Text>
    </Card>
  )
}
