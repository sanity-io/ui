import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {Badge, Flex, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ a regular Badge beside size 0 text, where the badge label is larger than the text beside it
// @audit-ignore-end
// ✓ a compact Badge beside size 0 text, so the label and the text sit at the same size
export function Example() {
  return (
    <Flex alignItems="center" gap={2}>
      <Text size={0}>Spring campaign</Text>
      <Badge density="compact" tone="positive" iconStart={CheckmarkIcon} text="Published" />
    </Flex>
  )
}
