import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Popover, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Button iconEnd={ChevronDownIcon} /> with no text announces as an unnamed button
// @audit-ignore-end
// ✓ the text names what the Popover reveals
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
