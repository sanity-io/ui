import {Card, PressArea, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Card onClick={onOpen}>
// @audit-ignore-end
// ✓ wrap the Card in a PressArea to make the whole surface pressable
export function Example({onOpen}: {onOpen: () => void}) {
  return (
    <PressArea onClick={onOpen}>
      <Card>
        <Text>Open the draft</Text>
      </Card>
    </PressArea>
  )
}
