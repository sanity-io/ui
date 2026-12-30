import {Box, Container, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Container size={2}><Container size={1}>…</Container></Container>
// @audit-ignore-end
// ✓ one Container sets the width, and its children lay out inside it
export function Example() {
  return (
    <Container size={2}>
      <VStack gap={3}>
        <Box>First block</Box>
        <Box>Second block</Box>
      </VStack>
    </Container>
  )
}
