import {SearchInput} from '@sanity/ui'

// ✓ pass loading only while a request for the current query is in flight.
//   It swaps the search icon for a spinner and sets aria-busy on the input
export function Example({
  query,
  onQueryChange,
  pending,
}: {
  query: string
  onQueryChange: (q: string) => void
  pending: boolean
}) {
  return (
    <SearchInput
      aria-label="Search orders"
      placeholder="Search orders"
      value={query}
      onChange={(event) => onQueryChange(event.currentTarget.value)}
      loading={pending}
    />
  )
}
