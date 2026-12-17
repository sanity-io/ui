import {HStack, Switch, Text, VStack} from '@sanity/ui'

// ✗ "Hide archived items" on a switch, which describes the off state
// ✓ "Show archived items", the on state, written as a present-tense verb phrase
export function Example() {
  return (
    <VStack gap={3}>
      <HStack gap={2}>
        <Switch id="show-archived" />
        <Text as="label" htmlFor="show-archived">
          Show archived items
        </Text>
      </HStack>
    </VStack>
  )
}
