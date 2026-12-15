import {Button} from '@sanity/ui'

// ✗ <Tooltip content="Saving…"><Button disabled text="Save" /></Tooltip>. The disabled button leaves the tab order, so keyboard users never reach the tooltip.
// ✓ loading keeps the button focusable. Put any explanation in visible text beside it.
export function Example() {
  return <Button loading text="Publishing" />
}
