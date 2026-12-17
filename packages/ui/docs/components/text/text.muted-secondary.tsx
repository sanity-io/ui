import {Flex, Text} from '@sanity/ui'

// Secondary text carries muted, so it reads as less prominent than the title
export function Example() {
  return (
    <Flex flexDirection="column" gap={1}>
      <Text>Document title</Text>
      <Text size={1} muted>
        Edited 2 hours ago
      </Text>
    </Flex>
  )
}
