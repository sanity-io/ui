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

// ✓ PASSES — the root stacks in a column below 900px, the sidebar sizes to its content there
// and takes 260px from 900px up, and the content fills the rest
export function Correct() {
  return (
    <Flex flexDirection={['column', 'column', 'column', 'row']} minHeight="100dvh">
      <Box flexBasis={['auto', 'auto', 'auto', '260px']} flexShrink={0}>
        Sidebar
      </Box>
      <Box flexBasis={['100%', '100%', '100%', '0']} flexGrow={1} minWidth="0" overflow="hidden">
        Content
      </Box>
    </Flex>
  )
}
