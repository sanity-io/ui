import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {Flex, Icon, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Icon icon={CheckmarkIcon} size={0} /> beside <Text size={2}>, so the icon looks lost
// @audit-ignore-end
// ✓ the same size value on both
export function Example() {
  return (
    <Flex alignItems="center" gap={2}>
      <Icon icon={CheckmarkIcon} size={2} />
      <Text size={2}>Published</Text>
    </Flex>
  )
}
