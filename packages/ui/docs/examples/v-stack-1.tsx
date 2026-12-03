// correct — gap is the only spacing control
<VStack gap={4}>
  <Heading as="h2">Title</Heading>
  <Text>Body text</Text>
</VStack>

// wrong — TS2322: padding and alignItems do not exist on VStack
<VStack gap={4} padding={4} alignItems="center">
  ...
</VStack>
