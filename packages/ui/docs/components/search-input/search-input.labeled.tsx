import {SearchInput} from '@sanity/ui'
import {useState} from 'react'

export function Example() {
  const [query, setQuery] = useState('')

  return (
    <SearchInput
      aria-label="Search documents"
      placeholder="Search documents"
      value={query}
      onChange={(event) => setQuery(event.currentTarget.value)}
    />
  )
}
