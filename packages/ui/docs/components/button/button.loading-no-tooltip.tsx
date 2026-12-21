import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Tooltip content="Saving…"><Button disabled text="Save" /></Tooltip>. The disabled button leaves the tab order, so keyboard users never reach the tooltip.
// @audit-ignore-end
// ✓ loading keeps the button focusable. Put any explanation in visible text beside it.
export function Example() {
  return <Button loading text="Publishing" />
}
