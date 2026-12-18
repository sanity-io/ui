import {TrashIcon} from '@sanity/icons/Trash'
import {IconButton} from '@sanity/ui'

// ✗ <IconButton icon={TrashIcon} />, with no aria-label. This is a TypeScript error.
// ✗ <IconButton aria-label="Delete document" />, with no icon. This is a TypeScript error.
// ✓ both icon and aria-label
export function Example({onDelete}: {onDelete: () => void}) {
  return (
    <IconButton icon={TrashIcon} aria-label="Delete document" tone="critical" onClick={onDelete} />
  )
}
