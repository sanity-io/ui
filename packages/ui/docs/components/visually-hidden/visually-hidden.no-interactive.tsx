import {TrashIcon} from '@sanity/icons/Trash'
import {Button, VisuallyHidden} from '@sanity/ui'

// @audit-ignore-start
// ✗ a button inside VisuallyHidden is invisible, but Tab still reaches it
export function Wrong() {
  return (
    <VisuallyHidden>
      <Button level="tertiary" iconStart={TrashIcon} text="Delete" tone="critical" />
    </VisuallyHidden>
  )
}
// @audit-ignore-end

// ✓ show the action. Remove it from the page when it isn't needed.
export function Example() {
  return <Button level="tertiary" iconStart={TrashIcon} text="Delete" tone="critical" />
}
