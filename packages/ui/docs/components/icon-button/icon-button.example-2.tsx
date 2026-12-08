import { IconButton, Tooltip } from '@sanity/ui'
import { TrashIcon } from '@sanity/icons/Trash'

export function Example() {
  return (
    <Tooltip content="Delete document">
      <IconButton icon={TrashIcon} aria-label="Delete document" tone="critical" />
    </Tooltip>
  )
}
