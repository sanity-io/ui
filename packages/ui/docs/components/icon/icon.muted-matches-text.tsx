import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {Flex, Icon, Text} from '@sanity/ui'

// ✗ <Text muted> beside an Icon with no muted, so the icon stands out from its text
// ✓ muted on both, so they share the same reduced-contrast look
export function Example() {
  return (
    <Flex alignItems="center" gap={2}>
      <Icon icon={CheckmarkIcon} muted />
      <Text muted size={1}>
        Saved 2 minutes ago
      </Text>
    </Flex>
  )
}
