import {TextInput, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ The placeholder restates the label
export function Wrong() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="name">
        Name
      </Text>
      <TextInput id="name" placeholder="Name" />
    </VStack>
  )
}
// @audit-ignore-end

// ✓ The placeholder shows a short example value
export function Correct() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="name">
        Name
      </Text>
      <TextInput id="name" placeholder="Jane Cooper" />
    </VStack>
  )
}

// ✓ A format placeholder, sentence case, no trailing punctuation
export function CorrectPhone() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="phone">
        Phone number
      </Text>
      <TextInput id="phone" placeholder="(555) 123-4567" />
    </VStack>
  )
}
