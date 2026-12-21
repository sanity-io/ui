import {Grid} from '@sanity/ui'

// ✗ gridTemplateColumns="33% 33% 33%" or "200px 200px" with fixed widths
// ✓ repeat(3, minmax(0, 1fr)) keeps three equal columns that can shrink
export function Example() {
  return <Grid gridTemplateColumns="repeat(3, minmax(0, 1fr))" gap={2} />
}
