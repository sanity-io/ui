import {Flex, Grid} from '@sanity/ui'

// ✗ <Box display="flex">…</Box>, which renders as display: block
// ✗ <Box display="grid">…</Box>, which renders as display: block
// ✗ <Box style={{ display: 'flex' }}>…</Box>, an inline style that skips the layout props
// ✓ Flex for flex layout, and Grid for grid layout
export function Example() {
  return (
    <>
      <Flex gap={2}>{/* row content */}</Flex>
      <Grid gridTemplateColumns="repeat(2, 1fr)" gap={2}>
        {/* grid content */}
      </Grid>
    </>
  )
}
