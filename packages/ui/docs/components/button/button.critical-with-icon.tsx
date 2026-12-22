import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Button tone="critical" text="Delete" />, where red is the only signal
// @audit-ignore-end
// ✓ an icon that signals the destructive action, beside the label
export function Example({onDelete}: {onDelete: () => void}) {
  return <Button tone="critical" iconStart={ErrorOutlineIcon} text="Delete" onClick={onDelete} />
}
