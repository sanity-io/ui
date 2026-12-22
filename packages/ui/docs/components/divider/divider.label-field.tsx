import {Divider, Text, TextInput, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ the Divider between the label and its field reads as a new section
export function Wrong() {
  return (
    <VStack gap={4}>
      <Text as="label" htmlFor="page-title" weight="medium">
        Page title
      </Text>
      <Divider />
      <TextInput id="page-title" />
    </VStack>
  )
}
// @audit-ignore-end

// ✓ a small gap pairs the label with its field
export function Example() {
  return (
    <VStack gap={1}>
      <Text as="label" htmlFor="page-title" weight="medium">
        Page title
      </Text>
      <TextInput id="page-title" />
    </VStack>
  )
}
