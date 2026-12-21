import {SearchInput} from '@sanity/ui'

// ✗ <SearchInput type="text" />. SearchInput always renders type="search", and the prop is removed
// ✓ omit type
export function Example() {
  return <SearchInput aria-label="Search people" />
}
