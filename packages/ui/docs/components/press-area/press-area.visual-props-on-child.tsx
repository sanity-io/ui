import {Card, PressArea, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <PressArea padding={3} tone="suggest">, PressArea takes no layout or visual props
// @audit-ignore-end
// @audit-ignore-start
// ✗ <PressArea style={{ background: '#eef' }}>, which bypasses the tone scale
// @audit-ignore-end
// ✓ put padding and tone on the child Card
export function Example({onSelect}: {onSelect: () => void}) {
  return (
    <PressArea onClick={onSelect}>
      <Card tone="suggest" density="regular">
        <Text>Suggested template</Text>
      </Card>
    </PressArea>
  )
}
