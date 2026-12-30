import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Button text="Publish">Publish</Button>, where both render and the label shows twice
// @audit-ignore-end
// ✓ set the label with the text prop
export function Example({onPublish}: {onPublish: () => void}) {
  return <Button level="primary" text="Publish" onClick={onPublish} />
}
