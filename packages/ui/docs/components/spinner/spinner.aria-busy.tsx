import {Box, Spinner, Text} from '@sanity/ui'

// ✓ aria-busy marks the region that is loading. It is removed when loading completes.
export function Example({loading}: {loading: boolean}) {
  return (
    <Box aria-busy={loading || undefined}>
      {loading ? <Spinner /> : <Text>Documents loaded.</Text>}
    </Box>
  )
}
