import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Badge, Flex} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Badge tone="critical" text="Failed" /> — describes the item, with no state in the words and no icon
// @audit-ignore-end
// ✓ the text leads with the state
// ✓ or the badge carries an icon that reinforces the state
export function Example() {
  return (
    <Flex gap={2}>
      <Badge tone="critical" text="Error: upload failed" />
      <Badge tone="critical" iconStart={ErrorOutlineIcon} text="Failed" />
    </Flex>
  )
}
