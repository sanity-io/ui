import {Avatar, Flex, Popover, PressArea, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Box> as the Popover.Trigger child renders, but never opens the Popover
// @audit-ignore-end
// ✓ PressArea renders a button, so the trigger opens the Popover
export function Example() {
  return (
    <Popover>
      <Popover.Trigger>
        <PressArea>
          <Flex alignItems="center" gap={2}>
            <Avatar name="Ada Lovelace" size={0} />
            <Text size={1}>Ada Lovelace</Text>
          </Flex>
        </PressArea>
      </Popover.Trigger>
      <Popover.Content>
        <Text size={1}>Profile details</Text>
      </Popover.Content>
    </Popover>
  )
}
