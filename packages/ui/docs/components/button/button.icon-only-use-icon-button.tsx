import {TrashIcon} from '@sanity/icons/Trash'
import {IconButton} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Button iconStart={TrashIcon} />, with no text, so the control has no name
// @audit-ignore-end
// ✓ IconButton with an aria-label
export function Example({onDelete}: {onDelete: () => void}) {
  return (
    <IconButton
      icon={TrashIcon}
      aria-label="Delete item"
      tone="critical"
      level="tertiary"
      onClick={onDelete}
    />
  )
}
