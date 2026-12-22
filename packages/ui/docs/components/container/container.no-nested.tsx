import {Container, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Container size={2}><Container size={1}>…</Container></Container>
// @audit-ignore-end
// ✓ one Container sets the width, and its children lay out inside it
export function Example() {
  return (
    <Container size={2}>
      <VStack gap={3}>
        <div>First block</div>
        <div>Second block</div>
      </VStack>
    </Container>
  )
}
