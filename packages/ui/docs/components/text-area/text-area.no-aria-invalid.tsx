import {TextArea} from '@sanity/ui'

// ✗ <TextArea aria-invalid="true" />. TextArea overwrites it from hasError
// ✓ set hasError instead
export function Example() {
  return <TextArea aria-label="Notes" hasError rows={3} />
}
