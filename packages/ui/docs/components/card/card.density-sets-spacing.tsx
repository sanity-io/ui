import {Card, Heading, Text, VStack} from '@sanity/ui'

// density sets padding, gap, and border-radius together
export function Example() {
  return (
    <Card density="loose">
      <VStack gap={3}>
        <Heading as="h2">Title</Heading>
        <Text>Body</Text>
      </VStack>
    </Card>
  )
}
