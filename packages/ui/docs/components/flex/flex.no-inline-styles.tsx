import {Flex, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Flex style={{ alignItems: 'center', gap: 8 }}>
// @audit-ignore-end
// ✓ use the Flex props
export function Example() {
  return (
    <Flex alignItems="center" gap={2}>
      <Text>Label</Text>
      <Text>Value</Text>
    </Flex>
  )
}
