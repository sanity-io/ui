import {Button, Tooltip} from '@sanity/ui'

// There is no disabled prop on Tooltip. When the button is disabled, render it without the
// Tooltip wrapper, and explain the block in visible text next to it.
export function Example({canPublish}: {canPublish: boolean}) {
  if (!canPublish) {
    return <Button level="primary" text="Publish" disabled />
  }

  return (
    <Tooltip content="Publishes the page to your live site">
      <Button level="primary" text="Publish" />
    </Tooltip>
  )
}
