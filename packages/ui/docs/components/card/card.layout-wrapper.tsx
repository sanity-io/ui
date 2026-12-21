import {Box, Card, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Card width="320px"> — Card takes no layout props
// @audit-ignore-end
// ✓ a Box controls the size, the Card carries the look
export function Example() {
  return (
    <Box width="320px">
      <Card>
        <Text>Content</Text>
      </Card>
    </Box>
  )
}
