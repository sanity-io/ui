import {Avatar, AvatarStack} from '@sanity/ui'

// ✓ maxLength shows the last 3 Avatars and adds the overflow count.
// Put the people who matter most last. Don't add an AvatarCounter yourself.
export function Example() {
  return (
    <AvatarStack maxLength={3}>
      <Avatar name="Sam Lee" />
      <Avatar name="Priya Shah" />
      <Avatar name="Jordan Kim" />
      <Avatar name="Ada Lovelace" />
      <Avatar name="Ben Ortiz" />
    </AvatarStack>
  )
}
