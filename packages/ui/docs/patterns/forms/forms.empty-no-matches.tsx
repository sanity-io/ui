import {Box, Text, TextInput, VStack} from '@sanity/ui'

// ✓ Say so briefly, and echo the query back
export function NoMatches({query}: {query: string}) {
  return (
    <VStack gap={3}>
      <Text as="label" htmlFor="search-matches">
        Search
      </Text>
      <TextInput id="search-matches" placeholder="Search" value={query} />
      <Box padding={2}>
        <Text size={1} muted>
          No results for "{query}".
        </Text>
      </Box>
    </VStack>
  )
}

// ✓ A short message when the search has no matches
export function NoMatchesShort() {
  return (
    <VStack gap={3}>
      <Text as="label" htmlFor="search-short">
        Search
      </Text>
      <TextInput id="search-short" placeholder="Search" />
      <Text size={1} muted>
        No matches found.
      </Text>
    </VStack>
  )
}
