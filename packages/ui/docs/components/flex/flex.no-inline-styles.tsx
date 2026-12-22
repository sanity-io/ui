import {Flex, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Flex style={{ gap: 8 }}>
// @audit-ignore-end
// ✓ use the Flex props
export function Example() {
  return (
    <Flex gap={2}>
      <Text>Label</Text>
      <Text>Value</Text>
    </Flex>
  )
}
