import { Badge, HStack, Inline } from '@sanity/ui'

// Before
export function Before() {
  return (
    <Inline gap={2}>
      <Badge>One</Badge>
      <Badge>Two</Badge>
    </Inline>
  )
}

// After
export function After() {
  return (
    <HStack gap={2}>
      <Badge>One</Badge>
      <Badge>Two</Badge>
    </HStack>
  )
}
