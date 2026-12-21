import {Text, TextInput, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <TextInput type="checkbox" />, or any control type. TextInput is a text field and TypeScript does not catch it
// @audit-ignore-end
// ✓ set type to the kind of text the field takes, so the right keyboard and autofill appear
export function Example() {
  return (
    <VStack gap={3}>
      <VStack gap={2}>
        <Text as="label" htmlFor="phone">
          Phone
        </Text>
        <TextInput id="phone" type="tel" autoComplete="tel" />
      </VStack>
      <VStack gap={2}>
        <Text as="label" htmlFor="website">
          Website
        </Text>
        <TextInput id="website" type="url" autoComplete="url" />
      </VStack>
    </VStack>
  )
}
