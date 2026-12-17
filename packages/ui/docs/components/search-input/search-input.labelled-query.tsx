import {SearchInput} from '@sanity/ui'
import {useState} from 'react'

// A labelled search field that follows a query. Clearing the field runs onChange
// with an empty value, so the clear button needs no handler of its own.
export function Example({isSearching}: {isSearching: boolean}) {
  const [query, setQuery] = useState('')

  return (
    <SearchInput
      aria-label="Search documents"
      placeholder="Search documents"
      value={query}
      onChange={(event) => setQuery(event.currentTarget.value)}
      loading={isSearching}
    />
  )
}
