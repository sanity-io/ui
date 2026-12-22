import {Checkbox, HStack, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Checkbox indeterminate /> to mean "no preference" on a form option.
// @audit-ignore-end
//   indeterminate is a mixed group state, not a value
// ✓ a form option is checked or unchecked. Keep indeterminate for a "select all"
//   parent (see checkbox.row-selection.tsx)
export function Example({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <HStack gap={2}>
      <Checkbox
        id="public-profile"
        checked={checked}
        onChange={(event) => onChange(event.currentTarget.checked)}
      />
      <Text as="label" htmlFor="public-profile">
        Show my profile publicly
      </Text>
    </HStack>
  )
}
