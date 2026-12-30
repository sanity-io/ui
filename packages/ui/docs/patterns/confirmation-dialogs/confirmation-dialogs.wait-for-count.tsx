import {TrashIcon} from '@sanity/icons/Trash'
import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ Confirm is available before the reference count resolves.
export function ConfirmImmediately({onConfirm}: {onConfirm: () => void}) {
  return (
    <Button
      level="primary"
      text="Confirm"
      tone="critical"
      iconStart={TrashIcon}
      onClick={onConfirm}
    />
  )
}
// @audit-ignore-end

// ✓ Confirm waits for the count, and names the consequence directly. The button
// stays focusable while it is blocked: aria-disabled blocks the action, and the
// click handler does nothing until the count arrives.
export function ConfirmAfterCount({
  referenceCount,
  onConfirm,
}: {
  referenceCount: number | null
  onConfirm: () => void
}) {
  const ready = referenceCount != null

  return (
    <Button
      text={ready ? `Delete (${referenceCount} refs)` : 'Checking references…'}
      tone="critical"
      level="primary"
      iconStart={TrashIcon}
      aria-disabled={!ready}
      onClick={ready ? onConfirm : undefined}
    />
  )
}
