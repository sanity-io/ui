import {Container} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Container> renders a generic <div> for the page's primary content
// @audit-ignore-end
// ✓ as="main" renders a <main> landmark around the primary content
export function Example() {
  return (
    <Container as="main" size={2}>
      Primary page content
    </Container>
  )
}
