import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {Icon} from '@sanity/ui'

// ✗ <Icon icon={CheckmarkIcon} /> with no adjacent text, so the meaning is hidden from screen readers
// ✓ an aria-label that describes the meaning
export function Example() {
  return <Icon icon={CheckmarkIcon} aria-label="Published" tone="positive" />
}
