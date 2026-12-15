import {Card, PressArea, Text} from '@sanity/ui'

// ✗ <PressArea> in a form with no type, so the browser treats it as a submit button
// ✓ type="button" keeps the press from submitting the form
export function Example({onSelect}: {onSelect: () => void}) {
  return (
    <form>
      <PressArea type="button" onClick={onSelect}>
        <Card>
          <Text>Choose template</Text>
        </Card>
      </PressArea>
    </form>
  )
}
