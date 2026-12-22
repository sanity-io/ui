import {Box} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Box style={{ padding: 12, width: 320, borderRadius: 6 }}>
// @audit-ignore-end
// ✓ use the Box props: padding, width and radius
export function Example() {
  return (
    <Box padding={3} width="320px" radius={3}>
      {/* content */}
    </Box>
  )
}
