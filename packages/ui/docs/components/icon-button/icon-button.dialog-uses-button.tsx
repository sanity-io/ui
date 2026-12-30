import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Button, Flex} from '@sanity/ui'

// @audit-ignore-start
// ✗ an IconButton as the cancel action in a dialog, where the meaning is not visible
// @audit-ignore-end
// ✓ Button with a visible label for each dialog action
export function Example({
  count,
  onCancel,
  onConfirm,
}: {
  count: number
  onCancel: () => void
  onConfirm: () => void
}) {
  return (
    <Flex gap={2} justifyContent="flex-end">
      <Button level="secondary" text="Cancel" onClick={onCancel} />
      <Button
        level="primary"
        tone="critical"
        iconStart={ErrorOutlineIcon}
        text={`Delete ${count} items`}
        onClick={onConfirm}
      />
    </Flex>
  )
}
