import {Checkbox, HStack, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Checkbox />. With no name, it is announced as an unlabeled checkbox
// @audit-ignore-end
// ✓ link a visible label with id and htmlFor
// ✓ or use aria-label when there is no visible text
// ✓ or point aria-labelledby at text that already names it
export function Example() {
  return (
    <VStack gap={3}>
      <HStack gap={2}>
        <Checkbox id="terms" />
        <Text as="label" htmlFor="terms">
          Accept the terms of service
        </Text>
      </HStack>

      <Checkbox aria-label="Select all documents" />

      <HStack gap={2}>
        <Checkbox aria-labelledby="doc-42-title" />
        <Text id="doc-42-title">Getting started guide</Text>
      </HStack>
    </VStack>
  )
}
