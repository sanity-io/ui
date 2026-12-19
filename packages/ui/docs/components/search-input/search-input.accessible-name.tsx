import {SearchInput} from '@sanity/ui'

// ✗ <SearchInput /> with no name, so it is announced as an unlabeled search field
// ✓ give it a visible label with htmlFor, or an aria-label
export function Example() {
  return <SearchInput aria-label="Search projects" />
}
