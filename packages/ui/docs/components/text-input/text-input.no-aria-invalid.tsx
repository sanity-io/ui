import {Text, TextInput, VStack} from '@sanity/ui'

// ✗ <TextInput aria-invalid="true" />. TextInput overwrites it from hasError
// ✓ set hasError instead
export function Example() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="handle">
        Handle
      </Text>
      <TextInput id="handle" hasError aria-describedby="handle-error" />
      <Text id="handle-error" size={1} tone="critical">
        This handle is taken.
      </Text>
    </VStack>
  )
}
