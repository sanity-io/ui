import {Button} from '@sanity/ui'

// ✗ a Menu with one item, which adds a trigger and a list for a single action
// ✓ a single Button does the same job
export function Example({onPublish}: {onPublish: () => void}) {
  return <Button text="Publish" onClick={onPublish} />
}
