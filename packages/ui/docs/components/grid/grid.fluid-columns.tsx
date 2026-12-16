import {Grid} from '@sanity/ui'

// ✗ gridTemplateColumns="200px 200px 200px" fixes each column at 200px
// ✓ repeat() with fr units keeps the columns fluid
export function Example() {
  return <Grid gridTemplateColumns="repeat(3, 1fr)" gap={2} />
}
