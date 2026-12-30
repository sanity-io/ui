import {Box, Button, Flex, Heading} from '@sanity/ui'

// @audit-ignore-start
// ✗ minWidth="0" lets the title squash to nothing and overlap the actions
export function Wrong() {
  return (
    <Flex gap={2}>
      <Box flexGrow={1} minWidth="0">
        <Heading as="h2">Document title</Heading>
      </Box>
      <Button level="tertiary" text="Edit" />
      <Button level="tertiary" text="Delete" />
    </Flex>
  )
}
// @audit-ignore-end

// ✓ minWidth="200px" forces the row to wrap when content can't fit
export function Correct() {
  return (
    <Flex gap={2} flexWrap="wrap">
      <Box flexGrow={1} minWidth="200px">
        <Heading as="h2">Document title</Heading>
      </Box>
      <Button level="tertiary" text="Edit" />
      <Button level="tertiary" text="Delete" />
    </Flex>
  )
}
