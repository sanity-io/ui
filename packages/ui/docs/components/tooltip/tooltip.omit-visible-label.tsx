import {Button} from '@sanity/ui'

// ✗ a Tooltip that repeats "Publish" next to a Button already labelled "Publish"
// ✓ no Tooltip. The label is visible, so the button needs no extra text.
export function Example() {
  return <Button text="Publish" />
}
