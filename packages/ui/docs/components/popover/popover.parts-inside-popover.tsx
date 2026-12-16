import {Button, Popover, Text} from '@sanity/ui'
import {ChevronDownIcon} from '@sanity/icons/ChevronDown'

// ✗ <Popover.Content> outside a <Popover> throws an error that names the part
// ✓ Popover.Trigger and Popover.Content both sit inside one Popover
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
