import {Flex, List, Text} from '@sanity/ui'

export function Example() {
  return (
    <List>
      <List.Item>
        <Flex gap={3}>
          <List.ItemImage src="/thumb.jpg" alt="" />
          <Text size={1}>My document</Text>
        </Flex>
      </List.Item>
    </List>
  )
}
