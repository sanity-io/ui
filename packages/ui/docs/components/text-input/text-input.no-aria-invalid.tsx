import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Flex, Icon, Text, TextInput, VStack} from '@sanity/ui'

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
      <Flex alignItems="center" gap={2}>
        <Icon icon={ErrorOutlineIcon} tone="critical" />
        <Text id="handle-error" size={1} tone="critical">
          This handle is taken.
        </Text>
      </Flex>
    </VStack>
  )
}
