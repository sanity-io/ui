import {HStack, Switch, Text} from '@sanity/ui'

// ✗ a Save button beside a Switch, which defers the change
// ✓ the change commits on toggle. No Save button
export function Example({enabled, onToggle}: {enabled: boolean; onToggle: (on: boolean) => void}) {
  return (
    <HStack gap={2}>
      <Switch
        id="public-page"
        checked={enabled}
        onChange={(event) => onToggle(event.currentTarget.checked)}
      />
      <Text as="label" htmlFor="public-page">
        Make this page public
      </Text>
    </HStack>
  )
}
