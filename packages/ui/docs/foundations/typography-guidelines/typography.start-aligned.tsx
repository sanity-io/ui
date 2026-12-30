import {Text, Heading, VStack} from '@sanity/ui'

// Start-align body copy and titles. These are the default prop values, so no align prop is needed.
export function Example() {
  return (
    <VStack gap={2}>
      <Heading as="h2">Title</Heading>
      <Text>Descriptive text.</Text>
    </VStack>
  )
}
