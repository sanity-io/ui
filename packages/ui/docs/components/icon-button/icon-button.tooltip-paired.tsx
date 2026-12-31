import {TrashIcon} from '@sanity/icons/Trash'
import {IconButton, Tooltip} from '@sanity/ui'

// @audit-ignore-start
// ✗ <IconButton> with no Tooltip, so the label is only available to screen readers
// @audit-ignore-end
// ✓ the Tooltip wraps the IconButton, and its content matches the aria-label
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
