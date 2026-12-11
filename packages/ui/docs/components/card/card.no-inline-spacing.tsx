import {Card, Text} from '@sanity/ui'

// ✗ <Card style={{ padding: 16, borderRadius: 6 }}>
// ✓ density sets padding and border-radius
export function Example() {
  return (
    <Card density="regular">
      <Text>Content</Text>
    </Card>
  )
}
