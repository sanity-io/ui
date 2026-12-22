import {HStack, Switch, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Save button beside a Switch, which defers the change
// @audit-ignore-end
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
        Public page
      </Text>
    </HStack>
  )
}
