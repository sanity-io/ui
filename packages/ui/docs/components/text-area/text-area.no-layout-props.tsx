import {Box, TextArea} from '@sanity/ui'

// @audit-ignore-start
// ✗ <TextArea padding={3} radius={2} flexGrow={1} />. TypeScript errors
// @audit-ignore-end
// ✓ size and space the field from a wrapping Box
export function Example() {
  return (
    <Box maxWidth="30rem" marginTop={3}>
      <TextArea aria-label="Notes" rows={4} />
    </Box>
  )
}
