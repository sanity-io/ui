import {TextArea} from '@sanity/ui'

// @audit-ignore-start
// ✗ <TextArea aria-invalid="true" />. TextArea overwrites it from hasError
// @audit-ignore-end
// ✓ set hasError instead
export function Example() {
  return <TextArea aria-label="Notes" hasError rows={3} />
}
