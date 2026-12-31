import {TrashIcon} from '@sanity/icons/Trash'
import {IconButton, Tooltip} from '@sanity/ui'

// @audit-ignore-start
// ✗ <IconButton icon={TrashIcon} />, with no aria-label. This is a TypeScript error.
// @audit-ignore-end
// @audit-ignore-start
// ✗ <IconButton aria-label="Delete document" />, with no icon. This is a TypeScript error.
// @audit-ignore-end
// ✓ both icon and aria-label
export function Example({onDelete}: {onDelete: () => void}) {
  return (
    <Tooltip content="Delete document">
      <IconButton
        icon={TrashIcon}
        aria-label="Delete document"
        tone="critical"
        level="primary"
        onClick={onDelete}
      />
    </Tooltip>
  )
}
