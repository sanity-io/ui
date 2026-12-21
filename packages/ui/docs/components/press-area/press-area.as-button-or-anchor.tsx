import {PressArea, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <PressArea as="div"> — as accepts only 'button', 'a', or a component
// @audit-ignore-end
// ✓ as="a" with href when the press changes the URL
// ✓ no as (renders a button) when the press performs an action
export function Example({onToggle}: {onToggle: () => void}) {
  return (
    <>
      <PressArea as="a" href="/recipes/1">
        <Text>Open recipe</Text>
      </PressArea>
      <PressArea onClick={onToggle}>
        <Text>Show details</Text>
      </PressArea>
    </>
  )
}
