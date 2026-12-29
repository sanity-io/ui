import {AddIcon} from '@sanity/icons/Add'
import {Box, HStack, IconButton, Tooltip} from '@sanity/ui'

// @audit-ignore-start
// ✗ <IconButton icon={AddIcon} aria-label="Add item" flexShrink={0} />. IconButton takes no Box layout props.
// @audit-ignore-end
// ✓ wrap IconButton in a Box, and set the layout on the Box
export function Example({onAdd}: {onAdd: () => void}) {
  return (
    <HStack gap={2}>
      <Box flexShrink={0}>
        <Tooltip content="Add item">
          <IconButton icon={AddIcon} aria-label="Add item" onClick={onAdd} />
        </Tooltip>
      </Box>
    </HStack>
  )
}
