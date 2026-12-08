import {Box, Card, Grid} from '@sanity/ui'

// Featured item spans all 3 columns
export function Example() {
  return (
    <Grid gridTemplateColumns="repeat(3, 1fr)" gap={3}>
      <Box gridColumn="1 / -1">
        <Card>Featured</Card>
      </Box>
      <Card>Item A</Card>
      <Card>Item B</Card>
    </Grid>
  )
}
