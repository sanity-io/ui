import { Grid } from '@sanity/ui'

// Auto-fills columns, minimum 240px each, maximum 1fr
export function Example() {
  return (
    <Grid
      gridTemplateColumns="repeat(auto-fill, minmax(240px, 1fr))"
      gap={3}
    />
  )
}
