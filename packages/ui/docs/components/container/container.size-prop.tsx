import {Container} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Container style={{maxWidth: 720}}> sets max-width by hand
// @audit-ignore-end
// ✓ size picks the max-width from the design scale
export function Example() {
  return <Container size={2}>Standard article width</Container>
}
