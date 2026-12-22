import {Divider, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ two Dividers in a row draw a double rule with nothing between them
export function Wrong() {
  return (
    <VStack gap={4}>
      <Text>Publish</Text>
      <Divider />
      <Divider />
      <Text>Delete</Text>
    </VStack>
  )
}
// @audit-ignore-end

// ✓ one Divider between groups, and VStack gap sets the spacing
export function Example() {
  return (
    <VStack gap={4}>
      <Text>Publish</Text>
      <Divider />
      <Text>Delete</Text>
    </VStack>
  )
}
