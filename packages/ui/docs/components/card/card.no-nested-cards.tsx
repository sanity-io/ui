import {Card, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Card inside a Card
// @audit-ignore-end
// ✓ a VStack lays out the content inside one Card
export function Example() {
  return (
    <Card>
      <VStack gap={3}>
        <Text>Title</Text>
        <Text muted>Detail</Text>
      </VStack>
    </Card>
  )
}
