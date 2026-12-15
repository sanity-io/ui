import {MenuIcon} from '@sanity/icons/Menu'
import {Icon, PressArea} from '@sanity/ui'

// ✗ <PressArea onClick={onOpen}><Icon icon={MenuIcon} /></PressArea> with no accessible name
// ✓ aria-label describes the action, and the Icon stays decorative
export function Example({onOpen}: {onOpen: () => void}) {
  return (
    <PressArea onClick={onOpen} aria-label="Open menu">
      <Icon icon={MenuIcon} />
    </PressArea>
  )
}
