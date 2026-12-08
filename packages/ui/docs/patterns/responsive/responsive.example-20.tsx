import { Box, Flex } from '@sanity/ui'

// ✗ Undiscoverable pixel values via inline style
export function Wrong() {
  return (
    <Box style={{ padding: '12px', gap: '8px' }} />
  )
}

// ✓ Token-based — scales with user font-size settings
export function Correct() {
  return (
    <>
      <Box padding={3} />
      <Flex gap={2} />
    </>
  )
}
