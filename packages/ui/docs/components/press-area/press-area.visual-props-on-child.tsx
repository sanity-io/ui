import {Card, PressArea, Text} from '@sanity/ui'

// ✗ <PressArea padding={3} tone="suggest">, PressArea takes no layout or visual props
// ✗ <PressArea style={{ background: '#eef' }}>, which bypasses the tone scale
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
