import { Button, IconButton } from '@sanity/ui'
import { TrashIcon } from '@sanity/icons/Trash'

// icon-only control — IconButton, label on the control
export function Example1() {
  return (
    <IconButton
      icon={TrashIcon}
      aria-label="Delete item"
      level="tertiary"
      tone="critical"
    />
  )
}

// icon plus label — Button, icon decorates the text
export function Example2() {
  return (
    <Button
      iconStart={TrashIcon}
      text="Delete item"
      level="tertiary"
      tone="critical"
    />
  )
}
