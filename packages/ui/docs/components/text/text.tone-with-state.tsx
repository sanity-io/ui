import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Flex, Icon, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Text tone="critical">Upload failed</Text> with no second visual signal to reinforce state
// @audit-ignore-end
// ✓ the state in words, or a matching icon beside the text
export function Example() {
  return (
    <Flex alignItems="center" gap={2}>
      <Icon tone="critical" icon={ErrorOutlineIcon} />
      <Text tone="critical">Upload failed</Text>
    </Flex>
  )
}
