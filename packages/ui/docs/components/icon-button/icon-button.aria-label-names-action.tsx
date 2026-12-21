import {TrashIcon} from '@sanity/icons/Trash'
import {IconButton} from '@sanity/ui'

// @audit-ignore-start
// ✗ aria-label="Trash" names the icon, not the action
// @audit-ignore-end
// ✓ aria-label="Delete document" describes the action
export function Example({onDelete}: {onDelete: () => void}) {
  return (
    <IconButton icon={TrashIcon} aria-label="Delete document" tone="critical" onClick={onDelete} />
  )
}
