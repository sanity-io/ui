import {Box, HStack, Spinner, Text} from '@sanity/ui'

// ✓ aria-busy marks the region that is loading. It is removed when loading completes.
export function Example({loading}: {loading: boolean}) {
  return (
    <Box aria-busy={loading || undefined}>
      {loading ? (
        <HStack gap={2}>
          <Spinner />
          <Text>Loading documents…</Text>
        </HStack>
      ) : (
        <Text>Documents loaded.</Text>
      )}
    </Box>
  )
}
