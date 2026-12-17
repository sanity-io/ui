import {SearchInput} from '@sanity/ui'

// ✗ a separate Reset button beside the field. Clearing the field already clears the query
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
      value={query}
      onChange={(event) => onQueryChange(event.currentTarget.value)}
    />
  )
}
