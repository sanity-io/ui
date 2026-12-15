import {CommentIcon} from '@sanity/icons/Comment'
import {Badge, Flex, Icon} from '@sanity/ui'

// ✗ a comment icon with a "3" badge and no alternative for the icon
// ✓ the icon carries its own aria-label, since the number does not describe the icon
export function Example() {
  return (
    <Flex alignItems="center" gap={1}>
      <Icon icon={CommentIcon} aria-label="Comments" />
      <Badge text="3" />
    </Flex>
  )
}
