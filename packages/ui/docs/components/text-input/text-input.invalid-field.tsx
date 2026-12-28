import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Flex, Icon, Text, TextInput, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <TextInput hasError /> with no message. hasError colors the field and sets
// @audit-ignore-end
//   aria-invalid, but it renders no text
// ✓ add the error text yourself and link it with aria-describedby
export function Example() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="slug">
        Slug
      </Text>
      <TextInput id="slug" hasError aria-describedby="slug-error" />
      <Flex alignItems="center" gap={2}>
        <Icon icon={ErrorOutlineIcon} tone="critical" />
        <Text id="slug-error" size={1} tone="critical">
          Use lowercase letters, numbers and hyphens only.
        </Text>
      </Flex>
    </VStack>
  )
}
