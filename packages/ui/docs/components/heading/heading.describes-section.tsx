import {Card, Heading, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Heading as="h2" size={2}>Section 2</Heading> tells the reader nothing about the content
// @audit-ignore-end
// ✓ the heading names what the section contains
export function Example() {
  return (
    <VStack gap={3}>
      <Heading as="h2" size={2}>
        Publishing schedule
      </Heading>
      <Card density="loose">
        <Text size={1}>Documents publish at the time you set.</Text>
      </Card>
    </VStack>
  )
}
