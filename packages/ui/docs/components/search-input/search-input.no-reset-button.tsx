import {SearchInput} from '@sanity/ui'

// @audit-ignore-start
// ✗ a separate Reset button beside the field. Clearing the field already clears the query
// @audit-ignore-end
// ✓ handle clearing through onChange, with no extra control
export function Example({
  query,
  onQueryChange,
}: {
  query: string
  onQueryChange: (q: string) => void
}) {
  return (
    <SearchInput
      aria-label="Search tags"
      placeholder="Search tags"
      value={query}
      onChange={(event) => onQueryChange(event.currentTarget.value)}
    />
  )
}
