import {HStack, Select} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Select for status beside a Popover option list for author, in one filter bar
// @audit-ignore-end
// ✓ every filter in the group uses the same pattern
export function Example() {
  return (
    <HStack gap={2}>
      <Select aria-label="Status">
        <option value="all">All statuses</option>
        <option value="draft">Draft</option>
        <option value="published">Published</option>
      </Select>
      <Select aria-label="Author">
        <option value="all">All authors</option>
        <option value="me">Me</option>
      </Select>
    </HStack>
  )
}
