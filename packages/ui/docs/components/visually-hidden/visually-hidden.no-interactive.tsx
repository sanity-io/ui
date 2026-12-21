import {Button, VisuallyHidden} from '@sanity/ui'

// ✗ a button inside VisuallyHidden is invisible, but Tab still reaches it
export function Wrong() {
  return (
    <VisuallyHidden>
      <Button text="Delete" tone="critical" />
    </VisuallyHidden>
  )
}

// ✓ show the action. Remove it from the page when it isn't needed.
export function Example() {
  return <Button text="Delete" tone="critical" />
}
