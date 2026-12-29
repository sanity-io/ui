import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Box as="button" onClick={onSave}>
// @audit-ignore-end
// ✓ a Button provides the button role, focus, and keyboard handling
export function Example({onSave}: {onSave: () => void}) {
  return <Button level="primary" text="Save" onClick={onSave} />
}
