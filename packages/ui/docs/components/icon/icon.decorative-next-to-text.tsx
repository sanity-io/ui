import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {HStack, Icon, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Icon icon={CheckmarkIcon} aria-label="Published" /> beside the word "Published", which announces it twice
// @audit-ignore-end
// ✓ no aria-label: the Icon is hidden from screen readers, and the text carries the meaning
export function Example() {
  return (
    <HStack gap={2}>
      <Icon icon={CheckmarkIcon} tone="positive" />
      <Text>Published</Text>
    </HStack>
  )
}
