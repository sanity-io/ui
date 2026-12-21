import {TextArea, Text, VStack} from '@sanity/ui'

// ✓ give every field in one form the same density
export function Example() {
  return (
    <VStack gap={4}>
      <VStack gap={2}>
        <Text as="label" htmlFor="intro">
          Introduction
        </Text>
        <TextArea id="intro" density="loose" rows={4} />
      </VStack>
      <VStack gap={2}>
        <Text as="label" htmlFor="notes">
          Notes
        </Text>
        <TextArea id="notes" density="loose" rows={4} />
      </VStack>
    </VStack>
  )
}
