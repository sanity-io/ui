import {HStack, List, Text} from '@sanity/ui'

export function Example() {
  return (
    <List>
      <List.Item>
        <HStack gap={3}>
          <List.ItemImage src="/thumb.jpg" alt="" />
          <Text size={1}>My document</Text>
        </HStack>
      </List.Item>
    </List>
  )
}
