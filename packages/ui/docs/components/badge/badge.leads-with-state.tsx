import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Badge, Flex} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Badge tone="critical" text="Upload failed" /> — describes the item, with no state in the words and no icon
// @audit-ignore-end
// ✓ or the badge carries an icon that reinforces the state (recommended)
// ✓ or a badge without icon uses text to reinforce the the state (acceptable fallback when iconography can't work)
export function Example() {
  return (
    <Flex gap={2}>
      <Badge tone="critical" iconStart={ErrorOutlineIcon} text="Upload failed" />
      <Badge tone="critical" text="Error: upload failed" />
    </Flex>
  )
}
