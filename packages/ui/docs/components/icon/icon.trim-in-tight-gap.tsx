import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {Flex, Icon, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Icon icon={CheckmarkIcon} /> with its built-in padding, which widens the gap
// @audit-ignore-end
// ✓ trim removes the padding, so the gap alone sets the spacing
export function Example() {
  return (
    <Flex alignItems="center" gap={1}>
      <Icon icon={CheckmarkIcon} trim />
      <Text>Published</Text>
    </Flex>
  )
}
