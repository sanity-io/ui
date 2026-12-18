import {Text, TextInput, VStack} from '@sanity/ui'

// ✓ Helper text states a constraint the user needs before they type
export function Constraint() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="password">
        New password
      </Text>
      <TextInput id="password" type="password" aria-describedby="password-help" />
      <Text id="password-help" size={1} muted>
        Must be at least 12 characters with one number.
      </Text>
    </VStack>
  )
}

// ✓ Helper text gives the format to match
export function Format() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="start-date">
        Start date
      </Text>
      <TextInput id="start-date" aria-describedby="start-date-help" />
      <Text id="start-date-help" size={1} muted>
        Use the format YYYY-MM-DD.
      </Text>
    </VStack>
  )
}

// ✓ Helper text explains a purpose that is not obvious
export function Purpose() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="phone">
        Phone number (optional)
      </Text>
      <TextInput id="phone" aria-describedby="phone-help" />
      <Text id="phone-help" size={1} muted>
        We'll only contact you about urgent issues.
      </Text>
    </VStack>
  )
}
