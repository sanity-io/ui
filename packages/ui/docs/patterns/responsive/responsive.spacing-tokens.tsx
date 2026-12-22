// Common values: gap={2} for toolbar icon rows, gap={3} for flex rows, padding={3} for cards and nav items, padding={4} for the content area.

import {Box, Flex} from '@sanity/ui'

// @audit-ignore-start
// ✗ Undiscoverable pixel values via inline style
export function Wrong() {
  return <Box style={{padding: '12px', gap: '8px'}} />
}
// @audit-ignore-end

// ✓ Token-based — scales with user font-size settings
export function Correct() {
  return (
    <>
      <Box padding={3} />
      <Flex gap={2} />
    </>
  )
}
