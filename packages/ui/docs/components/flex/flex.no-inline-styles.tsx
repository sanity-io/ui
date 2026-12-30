import {Flex, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Flex style={{ alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
// @audit-ignore-end
// ✓ use the Flex props. Alignment and justification are props too, so no inline style is needed.
export function Example() {
  return (
    <Flex alignItems="center" justifyContent="space-between" gap={2}>
      <Text>Label</Text>
      <Text>Value</Text>
    </Flex>
  )
}
