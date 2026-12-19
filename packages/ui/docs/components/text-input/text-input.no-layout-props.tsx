import {Box, TextInput} from '@sanity/ui'

// ✗ <TextInput margin={3} padding={2} width={300} />. These are TypeScript errors, and the native width does nothing here
// ✓ size and space the field from a wrapping Box or Flex
export function Example() {
  return (
    <Box marginTop={3} maxWidth="20rem">
      <TextInput aria-label="Search by name" />
    </Box>
  )
}
