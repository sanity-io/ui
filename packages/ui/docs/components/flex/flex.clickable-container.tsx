import {Flex, PressArea, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Flex onClick={onOpen}>
// @audit-ignore-end
// ✓ wrap the Flex in a PressArea to make the whole container clickable
export function Example({onOpen}: {onOpen: () => void}) {
  return (
    <PressArea onClick={onOpen}>
      <Flex alignItems="center" gap={2}>
        <Text>Draft</Text>
        <Text muted>Edited today</Text>
      </Flex>
    </PressArea>
  )
}
