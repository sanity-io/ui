import {Button} from '@sanity/ui'

// ✗ <Box as="button" onClick={onSave}>
// ✓ a Button provides the button role, focus, and keyboard handling
export function Example({onSave}: {onSave: () => void}) {
  return <Button text="Save" onClick={onSave} />
}
