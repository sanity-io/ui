import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Menu with one item, which adds a trigger and a list for a single action
// @audit-ignore-end
// ✓ a single Button does the same job
export function Example({onPublish}: {onPublish: () => void}) {
  return <Button level="primary" text="Publish" onClick={onPublish} />
}
