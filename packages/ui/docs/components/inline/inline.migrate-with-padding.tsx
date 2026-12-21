import {Badge, Box, HStack, Inline} from '@sanity/ui'

// @audit-ignore-start
// Before
export function Before() {
  return (
    <Inline gap={2} padding={3}>
      <Badge>One</Badge>
      <Badge>Two</Badge>
    </Inline>
  )
}
// @audit-ignore-end

// After
export function Example() {
  return (
    <Box padding={3}>
      <HStack gap={2}>
        <Badge>One</Badge>
        <Badge>Two</Badge>
      </HStack>
    </Box>
  )
}
