import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Checkbox, Flex, HStack, Icon, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Checkbox hasError /> alone. The error styling says nothing about what is wrong
// @audit-ignore-end
// ✓ show a visible message and link it with aria-describedby
export function Example() {
  return (
    <VStack gap={2}>
      <HStack gap={2}>
        <Checkbox id="accept-terms" hasError aria-describedby="accept-terms-error" />
        <Text as="label" htmlFor="accept-terms">
          Accept the terms of service
        </Text>
      </HStack>
      <Flex alignItems="center" gap={2}>
        <Icon icon={ErrorOutlineIcon} tone="critical" />
        <Text id="accept-terms-error" size={1} tone="critical">
          Accept the terms to create an account.
        </Text>
      </Flex>
    </VStack>
  )
}
