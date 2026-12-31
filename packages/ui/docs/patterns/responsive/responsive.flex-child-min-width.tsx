import {CloseIcon} from '@sanity/icons/Close'
import {Box, Flex, Heading, IconButton} from '@sanity/ui'

// @audit-ignore-start
// ✗ Long heading in flex row pushes layout past viewport
export function Wrong() {
  return (
    <Flex gap={3}>
      <Heading as="h2">A very long document title that overflows</Heading>
      <IconButton icon={CloseIcon} level="tertiary" aria-label="Close" />
    </Flex>
  )
}
// @audit-ignore-end

// ✓ Heading container can shrink; text truncates instead of overflowing.
// There is no flexWrap, because the heading should shrink, not push the button to a new line.
export function Correct() {
  return (
    <Flex gap={3}>
      <Box flexGrow={1} minWidth="0">
        <Heading as="h2" truncate={1}>
          A very long document title that overflows
        </Heading>
      </Box>
      <Box flexShrink={0}>
        <IconButton icon={CloseIcon} level="tertiary" aria-label="Close" />
      </Box>
    </Flex>
  )
}
