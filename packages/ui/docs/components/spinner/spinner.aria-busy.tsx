import {Box, Flex, Spinner, Text} from '@sanity/ui'

// ✓ aria-busy marks the region that is loading. It is removed when loading completes.
export function Example({loading}: {loading: boolean}) {
  return (
    <Box aria-busy={loading || undefined}>
      {loading ? (
        <Flex alignItems="center" gap={2}>
          <Spinner />
          <Text>Loading documents…</Text>
        </Flex>
      ) : (
        <Text>Documents loaded.</Text>
      )}
    </Box>
  )
}
