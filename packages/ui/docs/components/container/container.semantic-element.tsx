import {Container} from '@sanity/ui'

// ✗ <Container> renders a generic <div> for the page's primary content
// ✓ as="main" renders a <main> landmark around the primary content
export function Example() {
  return (
    <Container as="main" size={2}>
      Primary page content
    </Container>
  )
}
