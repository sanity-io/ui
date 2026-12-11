import {Card, Text, VStack} from '@sanity/ui'

// compact in a dense list, loose for a featured card, regular for standard spacing
export function Example() {
  return (
    <VStack gap={2}>
      <Card density="compact">
        <Text>Row in a dense list</Text>
      </Card>
      <Card>
        <Text>Standard card</Text>
      </Card>
      <Card density="loose">
        <Text>Featured card</Text>
      </Card>
    </VStack>
  )
}
