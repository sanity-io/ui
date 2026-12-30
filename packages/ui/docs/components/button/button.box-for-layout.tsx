import {Box, Button, Flex} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Button text="Save" flexGrow={1} />, because Button takes no Box layout props
// @audit-ignore-end
// ✓ wrap Button in a Box, and set the layout on the Box
export function Example({onSave}: {onSave: () => void}) {
  return (
    <Flex>
      <Box flexGrow={1}>
        <Button level="primary" fullWidth text="Save" onClick={onSave} />
      </Box>
    </Flex>
  )
}
