import { Badge, Box, HStack, Inline } from '@sanity/ui'

// Before
export function Before() {
  return (
    // oxlint-disable-next-line typescript/no-deprecated -- the "Before" side of the migration uses the deprecated Inline
    <Inline gap={2} padding={3}>
      <Badge>One</Badge>
      <Badge>Two</Badge>
    </Inline>
  )
}

// After
export function After() {
  return (
    <Box padding={3}>
      <HStack gap={2}>
        <Badge>One</Badge>
        <Badge>Two</Badge>
      </HStack>
    </Box>
  )
}
