import {Card, Heading, Text, VStack} from '@sanity/ui'

// density sets the Card's padding and gap together
// gap="inherit" makes the stack use the gap that density sets on the Card
export function Example() {
  return (
    <Card density="loose">
      <VStack gap="inherit">
        <Heading as="h2">Title</Heading>
        <Text>Body</Text>
      </VStack>
    </Card>
  )
}
