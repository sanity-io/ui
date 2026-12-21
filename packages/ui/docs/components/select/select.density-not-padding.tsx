import {Select} from '@sanity/ui'

// ✗ <Select fontSize={2} padding={3} radius={2} />. Select does not accept them
// ✓ use density for padding. The type size and the radius are fixed
export function Example() {
  return (
    <Select aria-label="Status" density="loose">
      <option value="draft">Draft</option>
      <option value="published">Published</option>
    </Select>
  )
}
