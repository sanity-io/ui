import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Badge, PressArea, Tooltip} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Tooltip content="Upload failed"><Badge tone="critical" text="Failed" /></Tooltip>
// @audit-ignore-end
//    A Badge is not a button, a link or a PressArea, so the Tooltip cannot attach to it.
// ✓ wrap the Badge in a PressArea, so it becomes the trigger.
//    Or put the information in visible text instead.
export function Example() {
  return (
    <Tooltip content="Upload failed. The file is not saved.">
      <PressArea>
        <Badge tone="critical" iconStart={ErrorOutlineIcon} text="Failed" />
      </PressArea>
    </Tooltip>
  )
}
