import {TrashIcon} from '@sanity/icons/Trash'
import {IconButton} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Icon icon={TrashIcon} aria-label="Delete item" /> alone, with no control around it
// @audit-ignore-end
// ✓ the label goes on the IconButton, and the Icon stays hidden from screen readers
export function Example({onDelete}: {onDelete: () => void}) {
  return (
    <IconButton
      icon={TrashIcon}
      aria-label="Delete item"
      level="tertiary"
      tone="critical"
      onClick={onDelete}
    />
  )
}
