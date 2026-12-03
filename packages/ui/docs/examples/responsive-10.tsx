{/* ✗ FAILS — sidebar won't collapse below 260px (no flexWrap, no flexShrink) */}
<Flex>
  <Box width="260px" flexShrink={0}>Sidebar</Box>
  <Box flexGrow={1}>Content</Box>
</Flex>

{/* ✗ ALSO FAILS — flexWrap is set, but the wrap never triggers at 375px */}
<Flex flexWrap="wrap" minHeight="100vh">
  <Box width="260px">Sidebar</Box>
  <Box flexGrow={1} minWidth="0">Content</Box>
</Flex>

{/* ✓ PASSES — both children claim a full row at narrow widths; sidebar takes 260px from 900px up */}
<Flex flexWrap="wrap" minHeight="100vh">
  <Box
    flexBasis={['100%', '100%', '100%', '260px']}
    flexShrink={0}
  >
    Sidebar
  </Box>
  <Box
    flexBasis={['100%', '100%', '100%', '0']}
    flexGrow={1}
    minWidth="0"
    overflow="hidden"
  >
    Content
  </Box>
</Flex>
