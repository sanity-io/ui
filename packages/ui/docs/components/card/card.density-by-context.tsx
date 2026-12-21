import {Card, Text, VStack} from '@sanity/ui'

// Every Card in one region uses the same density, so they line up.
export function Example() {
  return (
    <VStack gap={2}>
      <Card density="loose">
        <Text>First card</Text>
      </Card>
      <Card density="loose">
        <Text>Second card</Text>
      </Card>
      <Card density="loose">
        <Text>Third card</Text>
      </Card>
    </VStack>
  )
}
