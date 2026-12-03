{/* ✗ Long heading in flex row pushes layout past viewport */}
<Flex gap={3}>
  <Heading as="h2">A very long document title that overflows</Heading>
  <IconButton icon={CloseIcon} aria-label="Close" />
</Flex>

{/* ✓ Heading container can shrink; text truncates instead of overflowing */}
<Flex gap={3}>
  <Box flexGrow={1} minWidth="0">
    <Heading as="h2" truncate={1}>A very long document title that overflows</Heading>
  </Box>
  <Box flexShrink={0}>
    <IconButton icon={CloseIcon} aria-label="Close" />
  </Box>
</Flex>
