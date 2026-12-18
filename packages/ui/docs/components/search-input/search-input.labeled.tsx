import {SearchInput} from '@sanity/ui'
import {useState} from 'react'

export function Example() {
  const [query, setQuery] = useState('')
  const [isSearching] = useState(false)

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
