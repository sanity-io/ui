import {TrashIcon} from '@sanity/icons/Trash'
import {Flex, IconButton, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Tooltip content="Delete document"><IconButton disabled … /></Tooltip>
// @audit-ignore-end
//   A disabled button leaves the tab order, so keyboard users never reach the tooltip.
// ✓ no Tooltip when disabled, and a nearby message that says why the action is blocked
export function Example() {
  return (
    <Flex alignItems="center" gap={2}>
      <IconButton icon={TrashIcon} aria-label="Delete document" tone="critical" disabled />
      <Text muted size={1}>
        Unpublish the document before you delete it.
      </Text>
    </Flex>
  )
}
