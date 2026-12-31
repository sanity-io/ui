import {TrashIcon} from '@sanity/icons/Trash'
import {IconButton, Tooltip} from '@sanity/ui'

// @audit-ignore-start
// ✗ aria-label="Trash" names the icon, not the action
// @audit-ignore-end
// ✓ aria-label="Delete document" describes the action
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
