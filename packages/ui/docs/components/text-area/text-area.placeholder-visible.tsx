import {Text, TextArea, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ a placeholder longer than the field, which is cut off mid-sentence
// @audit-ignore-end
// ✓ a placeholder that fits fully inside the field
export function Example() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="feedback">
        Feedback
      </Text>
      <TextArea id="feedback" rows={3} placeholder="Describe what you tried" />
    </VStack>
  )
}
