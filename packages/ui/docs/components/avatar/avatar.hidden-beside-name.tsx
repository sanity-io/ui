import {Avatar, HStack, Text} from '@sanity/ui'

// ✓ the row already names the person, so the Avatar is hidden from screen readers
export function Example() {
  return (
    <HStack gap={2}>
      <Avatar name="Ada Lovelace" size={1} aria-hidden="true" />
      <Text>Ada Lovelace</Text>
    </HStack>
  )
}
