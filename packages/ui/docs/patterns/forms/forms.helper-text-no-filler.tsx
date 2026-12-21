import {Text, TextInput, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ The helper text repeats the label
export function Wrong() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="email">
        Email address
      </Text>
      <TextInput id="email" aria-describedby="email-help" />
      <Text id="email-help" size={1} muted>
        Enter a valid email address.
      </Text>
    </VStack>
  )
}
// @audit-ignore-end

// ✓ No helper text: the label and the format are enough
export function Correct() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="email">
        Email address
      </Text>
      <TextInput id="email" />
    </VStack>
  )
}
