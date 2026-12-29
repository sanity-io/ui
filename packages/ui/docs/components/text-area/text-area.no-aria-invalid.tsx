import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Flex, Icon, Text, TextArea, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <TextArea aria-invalid="true" />. TextArea overwrites it from hasError
// @audit-ignore-end
// ✓ set hasError instead, and describe the problem in text linked with aria-describedby
export function Example() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="notes">
        Notes
      </Text>
      <TextArea id="notes" hasError aria-describedby="notes-error" rows={3} />
      <Flex alignItems="center" gap={2}>
        <Icon icon={ErrorOutlineIcon} tone="critical" />
        <Text id="notes-error" size={1} tone="critical">
          Notes are missing. Add at least one sentence.
        </Text>
      </Flex>
    </VStack>
  )
}
