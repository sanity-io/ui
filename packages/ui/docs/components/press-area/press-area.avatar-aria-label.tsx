import {Avatar, PressArea} from '@sanity/ui'

// @audit-ignore-start
// ✗ <PressArea onClick={onOpen}><Avatar src={src} /></PressArea> with no accessible name
// @audit-ignore-end
// ✓ aria-label describes the action. The Avatar's name is the image alt text.
export function Example({onOpen}: {onOpen: () => void}) {
  return (
    <PressArea onClick={onOpen} aria-label="Open profile for Ada Lovelace">
      <Avatar name="Ada Lovelace" src="/images/ada.jpg" />
    </PressArea>
  )
}
