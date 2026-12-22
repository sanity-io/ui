import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Popover, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Button text="Filter results" /> gives no sign that it opens a Popover
// @audit-ignore-end
// ✓ an end-aligned ChevronDownIcon shows the trigger opens a panel
export function Example() {
  return (
    <Popover>
      <Popover.Trigger>
        <Button text="Filter results" iconEnd={ChevronDownIcon} />
      </Popover.Trigger>
      <Popover.Content>
        <Text size={1}>Filter by status, author and date.</Text>
      </Popover.Content>
    </Popover>
  )
}
