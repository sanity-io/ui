import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Popover, Text, Tooltip} from '@sanity/ui'

// Clicking the trigger hides the tooltip and keeps it hidden until the pointer leaves, so
// the tooltip does not cover the Popover that the click opens.
export function Example() {
  return (
    <Popover>
      <Popover.Trigger>
        <Tooltip content="Filter by status, author and date">
          <Button text="Filter results" iconEnd={ChevronDownIcon} />
        </Tooltip>
      </Popover.Trigger>
      <Popover.Content>
        <Text size={1}>Filter by status, author and date.</Text>
      </Popover.Content>
    </Popover>
  )
}
