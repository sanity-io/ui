import {Container} from '@sanity/ui'

// ✗ <Container style={{maxWidth: 720}}> sets max-width by hand
// ✓ size picks the max-width from the design scale
export function Example() {
  return <Container size={2}>Standard article width</Container>
}
