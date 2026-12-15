import {Box, PressArea, Text} from '@sanity/ui'

// ✗ <PressArea> directly in a row, which stretches to the full width of its parent
// ✓ wrap it in a sized parent to shrink it to its content
export function Example({onToggle}: {onToggle: () => void}) {
  return (
    <Box width="fit-content">
      <PressArea onClick={onToggle}>
        <Text>Filter</Text>
      </PressArea>
    </Box>
  )
}
