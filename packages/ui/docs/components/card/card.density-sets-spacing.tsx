import {Card, Heading, Text} from '@sanity/ui'

// density sets padding, gap, and border-radius together
export function Example() {
  return (
    <Card density="loose">
      <Heading as="h2">Title</Heading>
      <Text>Body</Text>
    </Card>
  )
}
