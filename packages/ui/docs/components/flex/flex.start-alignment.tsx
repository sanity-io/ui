import {Button, Flex, Text} from '@sanity/ui'

// Content is start-aligned. Only the button row is centered, as the design asks.
export function Example() {
  return (
    <Flex flexDirection="column" alignItems="flex-start" gap={3}>
      <Text>Content stays start-aligned.</Text>
      <Flex justifyContent="center" gap={2}>
        <Button text="Cancel" level="tertiary" />
        <Button text="Save" />
      </Flex>
    </Flex>
  )
}
