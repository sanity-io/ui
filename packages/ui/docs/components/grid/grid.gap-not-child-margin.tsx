import {Box, Grid} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Box margin={2}> on each cell to space the cells apart
// @audit-ignore-end
// ✓ gap on Grid spaces the cells, and the cells carry no margin
export function Example() {
  return (
    <Grid gridTemplateColumns="repeat(2, 1fr)" gap={2}>
      <Box>Cell one</Box>
      <Box>Cell two</Box>
    </Grid>
  )
}
