import {TrashIcon} from '@sanity/icons/Trash'
import {IconButton} from '@sanity/ui'

// ✗ aria-label="Trash" names the icon, not the action
// ✓ aria-label="Delete document" describes the action
export function Example({onDelete}: {onDelete: () => void}) {
  return (
    <IconButton icon={TrashIcon} aria-label="Delete document" tone="critical" onClick={onDelete} />
  )
}
