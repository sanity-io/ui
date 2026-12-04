import { Flex, Heading, Text } from '@sanity/ui'

export function Example() {
  return (
    <Flex flexDirection="column" gap={4} padding={4} alignItems="center">
      <Heading as="h2">Title</Heading>
      <Text>Body text</Text>
    </Flex>
  )
}
