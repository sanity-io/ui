import { Box, Card, Icon, PressArea } from '@sanity/ui'
import { MenuIcon } from '@sanity/icons/Menu'

// Default — full width, good for list rows and Cards
export function Example1() {
  return (
    <PressArea onClick={handleSelect}>
      <Card>...</Card>
    </PressArea>
  )
}

// Shrink to content — wrap in a sized parent
export function Example2() {
  return (
    <Box width="fit-content">
      <PressArea onClick={handleToggle}>
        <Icon icon={MenuIcon} />
      </PressArea>
    </Box>
  )
}
