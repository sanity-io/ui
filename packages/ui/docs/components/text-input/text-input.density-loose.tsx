import {Select, Text, TextInput, VStack} from '@sanity/ui'

// ✓ in a form with wide spacing, give every field the same density, including a Select beside it
export function Example() {
  return (
    <VStack gap={4}>
      <VStack gap={2}>
        <Text as="label" htmlFor="venue-name">
          Venue name
        </Text>
        <TextInput id="venue-name" density="loose" />
      </VStack>
      <VStack gap={2}>
        <Text as="label" htmlFor="venue-city">
          City
        </Text>
        <Select id="venue-city" density="loose">
          <option value="oslo">Oslo</option>
          <option value="bergen">Bergen</option>
        </Select>
      </VStack>
    </VStack>
  )
}
