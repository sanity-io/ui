import {Box, PressArea, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <PressArea> directly in a row, which stretches to the full width of its parent
// @audit-ignore-end
// ✓ wrap it in a sized parent to shrink it to its content
export function Example({onToggle}: {onToggle: () => void}) {
  return (
    <Box width="fit-content">
      <PressArea onClick={onToggle}>
        <Text>Show completed items</Text>
      </PressArea>
    </Box>
  )
}
