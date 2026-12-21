import {SearchInput} from '@sanity/ui'

// @audit-ignore-start
// ✗ <SearchInput /> with no name, so it is announced as an unlabeled search field
// @audit-ignore-end
// ✓ give it a visible label with htmlFor, or an aria-label
export function Example() {
  return <SearchInput aria-label="Search projects" placeholder="Search projects" />
}
