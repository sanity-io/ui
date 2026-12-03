{/* ✗ minWidth="0" lets the title squash to nothing and overlap the actions */}
<Flex gap={2}>
  <Box flexGrow={1} minWidth="0">
    <Heading as="h2">Document title</Heading>
  </Box>
  <Button text="Edit" />
  <Button text="Delete" />
</Flex>

{/* ✓ minWidth="200px" forces the row to wrap when content can't fit */}
<Flex gap={2} flexWrap="wrap">
  <Box flexGrow={1} minWidth="200px">
    <Heading as="h2">Document title</Heading>
  </Box>
  <Button text="Edit" />
  <Button text="Delete" />
</Flex>
