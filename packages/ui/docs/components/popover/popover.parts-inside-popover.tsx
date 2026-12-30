import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Popover, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Popover.Content> outside a <Popover> throws an error that names the part
// @audit-ignore-end
// ✓ Popover.Trigger and Popover.Content both sit inside one Popover
export function Example() {
  return (
    <Popover>
      <Popover.Trigger>
        <Button level="tertiary" text="Filter results" iconEnd={ChevronDownIcon} />
      </Popover.Trigger>
      <Popover.Content>
        <Text size={1}>Filter by status, author and date.</Text>
      </Popover.Content>
    </Popover>
  )
}
