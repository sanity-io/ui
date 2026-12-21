import {Flex, List, Text} from '@sanity/ui'

export function Example() {
  return (
    <List>
      <List.Item>
        <Flex alignItems="center" gap={3}>
          <List.ItemImage src="/thumb.jpg" alt="Document thumbnail" />
          <Text size={1}>My document</Text>
        </Flex>
      </List.Item>
    </List>
  )
}
