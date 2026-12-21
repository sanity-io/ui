import {Select, Text, VStack} from '@sanity/ui'

// ✓ in a form, link a visible label with id and htmlFor
export function Example() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="timezone">
        Time zone
      </Text>
      <Select id="timezone">
        <option value="Europe/Oslo">Oslo</option>
        <option value="America/New_York">New York</option>
      </Select>
    </VStack>
  )
}
