import {SearchInput} from '@sanity/ui'

;<SearchInput
  aria-label="Search documents"
  placeholder="Search documents"
  value={query}
  onChange={(event) => setQuery(event.currentTarget.value)}
  loading={isSearching}
/>
