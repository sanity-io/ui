import {Box} from '@sanity/ui'

// ✗ <Box style={{ padding: 12, width: 320, borderRadius: 6 }}>
// ✓ use the Box props: padding, width and radius
export function Example() {
  return (
    <Box padding={3} width="320px" radius={3}>
      {/* content */}
    </Box>
  )
}
