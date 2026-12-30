import {TrashIcon} from '@sanity/icons/Trash'
import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Button tone="critical" text="Delete" />, where red is the only signal
// @audit-ignore-end
// ✓ an icon that signals the destructive action, beside the label
export function Example({onDelete}: {onDelete: () => void}) {
  return (
    <Button
      level="primary"
      tone="critical"
      iconStart={TrashIcon}
      text="Delete"
      onClick={onDelete}
    />
  )
}
