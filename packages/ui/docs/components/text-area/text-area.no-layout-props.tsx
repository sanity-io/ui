import {Box, Text, TextArea, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <TextArea padding={3} radius={2} flexGrow={1} />. TypeScript errors
// @audit-ignore-end
// ✓ size and space the field from a wrapping Box
export function Example() {
  return (
    <Box maxWidth="30rem" marginTop={3}>
      <VStack gap={2}>
        <Text as="label" htmlFor="notes">
          Notes
        </Text>
        <TextArea id="notes" rows={4} />
      </VStack>
    </Box>
  )
}
