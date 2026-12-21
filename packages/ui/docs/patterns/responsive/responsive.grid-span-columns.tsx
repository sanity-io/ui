import {Box, Card, Grid} from '@sanity/ui'

// One column on narrow screens and three from 600px. The featured item spans every column
export function Example() {
  return (
    <Grid gridTemplateColumns={['1fr', null, 'repeat(3, 1fr)']} gap={3}>
      <Box gridColumn="1 / -1">
        <Card>Featured</Card>
      </Box>
      <Card>Item A</Card>
      <Card>Item B</Card>
    </Grid>
  )
}
