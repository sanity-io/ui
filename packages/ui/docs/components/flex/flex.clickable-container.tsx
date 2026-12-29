import {Flex, PressArea, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Flex onClick={onOpen}>
// @audit-ignore-end
// ✓ wrap the Flex in a PressArea to make the whole container clickable.
//   The Flex pushes the status to the far end and centers both items vertically,
//   which HStack can't do.
export function Example({onOpen}: {onOpen: () => void}) {
  return (
    <PressArea onClick={onOpen}>
      <Flex alignItems="center" justifyContent="space-between" gap={2}>
        <Text>Quarterly report</Text>
        <Text muted>Edited today</Text>
      </Flex>
    </PressArea>
  )
}
