import {Box, Flex} from '@sanity/ui'

// @audit-ignore-start
// ✗ FAILS — sidebar won't collapse below 260px (no flexWrap, no flexShrink)
export function Wrong1() {
  return (
    <Flex>
      <Box width="260px" flexShrink={0}>
        Sidebar
      </Box>
      <Box flexGrow={1}>Content</Box>
    </Flex>
  )
}
// @audit-ignore-end

// @audit-ignore-start
// ✗ ALSO FAILS — flexWrap is set, but the wrap never triggers at 375px
export function Wrong2() {
  return (
    <Flex flexWrap="wrap" minHeight="100dvh">
      <Box width="260px">Sidebar</Box>
      <Box flexGrow={1} minWidth="0">
        Content
      </Box>
    </Flex>
  )
}
// @audit-ignore-end

// ✓ PASSES — both children claim a full row at narrow widths; sidebar takes 260px from 900px up
export function Correct() {
  return (
    <Flex flexWrap="wrap" minHeight="100dvh">
      <Box flexBasis={['100%', '100%', '100%', '260px']} flexShrink={0}>
        Sidebar
      </Box>
      <Box flexBasis={['100%', '100%', '100%', '0']} flexGrow={1} minWidth="0" overflow="hidden">
        Content
      </Box>
    </Flex>
  )
}
