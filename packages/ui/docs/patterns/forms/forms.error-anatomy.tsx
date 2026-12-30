import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {HStack, Icon, Text, TextInput, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ Vague, and no field or next step
export function Wrong() {
  return (
    <VStack gap={2}>
      <TextInput id="email" hasError aria-describedby="email-error" />
      <HStack gap={2}>
        <Icon icon={ErrorOutlineIcon} tone="critical" />
        <Text id="email-error" size={1} tone="critical">
          Invalid input.
        </Text>
      </HStack>
    </VStack>
  )
}
// @audit-ignore-end

// ✓ Names the field, states the cause, and says what to do
export function Correct() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="email">
        Email address
      </Text>
      <TextInput id="email" hasError aria-describedby="email-error" />
      <HStack gap={2}>
        <Icon icon={ErrorOutlineIcon} tone="critical" />
        <Text id="email-error" size={1} tone="critical">
          Email address is missing an @ symbol. Use the format name@example.com.
        </Text>
      </HStack>
    </VStack>
  )
}
