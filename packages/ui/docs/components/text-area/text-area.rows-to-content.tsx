import {Text, TextArea, VStack} from '@sanity/ui'

// ✓ set rows to fit the text you expect. The default is 5
export function Example() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="summary">
        Summary
      </Text>
      <TextArea id="summary" rows={3} />
    </VStack>
  )
}
