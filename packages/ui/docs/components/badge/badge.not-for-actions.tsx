import {Button} from '@sanity/ui'

// ✗ <Badge onClick={publish} text="Publish" /> — a badge with no keyboard handling and no button role
// ✓ a Button for any action
export function Example({onPublish}: {onPublish: () => void}) {
  return <Button text="Publish" onClick={onPublish} />
}
