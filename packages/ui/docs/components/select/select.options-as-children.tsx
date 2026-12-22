import {Select} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Select options={[{value: 'draft', label: 'Draft'}]} />. Select has no options prop
// @audit-ignore-end
// ✓ pass native option elements as children, and group them with optgroup
export function Example() {
  return (
    <Select aria-label="Status">
      <option value="draft">Draft</option>
      <option value="scheduled">Scheduled</option>
      <option value="published">Published</option>
    </Select>
  )
}
