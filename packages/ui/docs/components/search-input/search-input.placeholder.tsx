import {SearchInput} from '@sanity/ui'

// @audit-ignore-start
// ✗ relying on the default placeholder. It is a space, kept so the clear button works
// @audit-ignore-end
// ✓ set a placeholder that tells the user what the search covers
export function Example() {
  return <SearchInput aria-label="Search documents" placeholder="Search by title or author" />
}
