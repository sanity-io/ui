import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Flex, Icon, Text, TextArea, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <TextArea hasError /> with no message
// @audit-ignore-end
// ✓ add the error text and link it with aria-describedby
export function Example() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="description">
        Description
      </Text>
      <TextArea id="description" hasError rows={4} aria-describedby="description-error" />
      <Flex alignItems="center" gap={2}>
        <Icon icon={ErrorOutlineIcon} tone="critical" />
        <Text id="description-error" size={1} tone="critical">
          Add a description of at least 20 characters.
        </Text>
      </Flex>
    </VStack>
  )
}
