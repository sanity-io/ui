import {Text, TextInput, VStack} from '@sanity/ui'

// ✗ No accessible name, and the error is shown only by color
export function Wrong() {
  return <TextInput hasError value={value} onChange={onChange} />
}

// ✓ Labeled, and the error is described in linked text
export function Correct() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="email">
        Email address
      </Text>
      <TextInput
        id="email"
        hasError
        aria-describedby="email-error"
        value={value}
        onChange={onChange}
      />
      <Text id="email-error" size={1} tone="critical">
        Error: Enter a valid email address.
      </Text>
    </VStack>
  )
}
