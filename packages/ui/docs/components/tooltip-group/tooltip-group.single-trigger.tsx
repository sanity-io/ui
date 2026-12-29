import {Button, Tooltip, TooltipGroup} from '@sanity/ui'

// @audit-ignore-start
// ✗ a TooltipGroup around one trigger adds markup and no behavior
export function Wrong() {
  return (
    <TooltipGroup>
      <Tooltip content="Publishes the page to your live site">
        <Button level="primary" text="Publish" />
      </Tooltip>
    </TooltipGroup>
  )
}
// @audit-ignore-end

// ✓ a single Tooltip, with no group
export function Example() {
  return (
    <Tooltip content="Publishes the page to your live site">
      <Button level="primary" text="Publish" />
    </Tooltip>
  )
}
