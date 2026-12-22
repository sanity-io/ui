import {Text, TextInput, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <TextInput aria-invalid="true" />. TextInput overwrites it from hasError
// @audit-ignore-end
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
