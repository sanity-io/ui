import { Button, Flex, Text } from '@sanity/ui'

export function Example() {
  return (
    <Flex gap={3} alignItems="center" justifyContent="space-between">
      <Text>Label</Text>
      <Button>Action</Button>
    </Flex>
  )
}
