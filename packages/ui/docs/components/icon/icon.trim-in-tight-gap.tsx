import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {HStack, Icon, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Icon icon={CheckmarkIcon} /> with its built-in padding, which widens the gap
// @audit-ignore-end
// ✓ trim removes the padding, so the gap alone sets the spacing
export function Example() {
  return (
    <HStack gap={1}>
      <Icon icon={CheckmarkIcon} trim />
      <Text>Published</Text>
    </HStack>
  )
}
