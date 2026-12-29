import {Button, Popover, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Tooltip content={<Button text="View history" />}> puts a button inside the label.
// @audit-ignore-end
// ✓ a Popover holds interactive content. The button sits in Popover.Content.
export function Example() {
  return (
    <Popover>
      <Popover.Trigger>
        <Button level="tertiary" text="About this document" />
      </Popover.Trigger>
      <Popover.Content>
        <Text size={1}>Last edited by Ada Lovelace.</Text>
        <Button level="tertiary" text="View history" />
      </Popover.Content>
    </Popover>
  )
}
