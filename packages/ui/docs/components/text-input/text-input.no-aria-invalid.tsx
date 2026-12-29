import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {HStack, Icon, Text, TextInput, VStack} from '@sanity/ui'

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
      <HStack gap={2}>
        <Icon size={1} icon={ErrorOutlineIcon} tone="critical" />
        <Text id="handle-error" size={1} tone="critical">
          This handle is taken. Choose a different one.
        </Text>
      </HStack>
    </VStack>
  )
}
