import {Button, Flex, Text} from '@sanity/ui'

export function Example() {
  return (
    <Flex gap={3} alignItems="flex-start" justifyContent="space-between">
      <Text>Label</Text>
      <Button level="primary" text="Save changes" />
    </Flex>
  )
}
