import {Box, Text, TextInput, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <TextInput margin={3} padding={2} width={300} />. These are TypeScript errors, and the native width does nothing here
// @audit-ignore-end
// ✓ size and space the field from a wrapping Box or Flex
export function Example() {
  return (
    <Box marginTop={3} maxWidth="20rem">
      <VStack gap={2}>
        <Text as="label" htmlFor="name">
          Name
        </Text>
        <TextInput id="name" />
      </VStack>
    </Box>
  )
}
