import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Tooltip that repeats "Publish" next to a Button already labelled "Publish"
// @audit-ignore-end
// ✓ no Tooltip. The label is visible, so the button needs no extra text.
export function Example() {
  return <Button level="primary" text="Publish" />
}
