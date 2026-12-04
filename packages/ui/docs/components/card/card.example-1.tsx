import { Card, Heading, Text } from '@sanity/ui'

// correct — density sets padding, gap, and border-radius
export function Example() {
  return (
    <Card density="loose">
      <Heading as="h2">Title</Heading>
      <Text>Body</Text>
    </Card>
  )
}
