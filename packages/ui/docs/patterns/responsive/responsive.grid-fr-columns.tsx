import {Card, Grid} from '@sanity/ui'

type Item = {id: string; title: string}

// ✓ 1 column on mobile, 2 on tablet, 3 on desktop
export function Example({items}: {items: Item[]}) {
  return (
    <Grid gridTemplateColumns={['1fr', '1fr', '1fr 1fr', 'repeat(3, 1fr)']} gap={3}>
      {items.map((item) => (
        <Card key={item.id}>{item.title}</Card>
      ))}
    </Grid>
  )
}
