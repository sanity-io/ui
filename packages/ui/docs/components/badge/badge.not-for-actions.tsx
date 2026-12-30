import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Badge onClick={publish} text="Publish" /> — a badge with no keyboard handling and no button role
// @audit-ignore-end
// ✓ a Button for any action
export function Example({onPublish}: {onPublish: () => void}) {
  return <Button level="primary" text="Publish" onClick={onPublish} />
}
