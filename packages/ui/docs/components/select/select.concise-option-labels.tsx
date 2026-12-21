import {Select} from '@sanity/ui'

// @audit-ignore-start
// ✗ <option>Sort the list by the date it was last updated</option>
// @audit-ignore-end
// @audit-ignore-start
// ✗ <option>By date: last updated</option>, which hides the distinguishing word
// @audit-ignore-end
// ✓ short labels that lead with the word that sets each option apart
export function Example() {
  return (
    <Select aria-label="Sort by">
      <option value="updated">Last updated</option>
      <option value="created">Date created</option>
      <option value="title">Title</option>
    </Select>
  )
}
