import {Button} from '@sanity/ui'

// ✗ <Button text="Publish">Publish</Button>, where both render and the label shows twice
// ✓ set the label with the text prop
export function Example({onPublish}: {onPublish: () => void}) {
  return <Button text="Publish" onClick={onPublish} />
}
