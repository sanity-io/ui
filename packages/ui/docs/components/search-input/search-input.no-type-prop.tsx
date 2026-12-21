import {SearchInput} from '@sanity/ui'

// @audit-ignore-start
// ✗ <SearchInput type="text" />. SearchInput always renders type="search", and the prop is removed
// @audit-ignore-end
// ✓ omit type
export function Example() {
  return <SearchInput aria-label="Search people" placeholder="Search people" />
}
