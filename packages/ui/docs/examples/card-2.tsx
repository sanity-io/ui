// wrong — an inner Box re-spaces the Card
<Card>
  <Box paddingTop={2}>
    <Text>Body</Text>
  </Box>
</Card>

// wrong — padding is not a Card prop, so this is a TypeScript error
<Card padding={4}>
  <Heading as="h2">Title</Heading>
</Card>
