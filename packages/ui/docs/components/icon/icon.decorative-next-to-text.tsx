import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {Flex, Icon, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Icon icon={CheckmarkIcon} aria-label="Published" /> beside the word "Published", which announces it twice
// @audit-ignore-end
// ✓ no aria-label: the Icon is hidden from screen readers, and the text carries the meaning
export function Example() {
  return (
    <Flex alignItems="center" gap={2}>
      <Icon icon={CheckmarkIcon} tone="positive" />
      <Text>Published</Text>
    </Flex>
  )
}
