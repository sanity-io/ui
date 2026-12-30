import {Button, Flex, Text} from '@sanity/ui'

// ✓ Everything sits at the start. Nothing is centered.
export function Example() {
  return (
    <Flex flexDirection="column" alignItems="flex-start" gap={3}>
      <Text>Content stays start-aligned.</Text>
      <Flex gap={2}>
        <Button text="Cancel" level="tertiary" />
        <Button level="primary" text="Save" />
      </Flex>
    </Flex>
  )
}
