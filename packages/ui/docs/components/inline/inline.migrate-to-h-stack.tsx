import {Badge, HStack, Inline} from '@sanity/ui'

// @audit-ignore-start
// Before
export function Before() {
  return (
    <Inline gap={2}>
      <Badge>One</Badge>
      <Badge>Two</Badge>
    </Inline>
  )
}
// @audit-ignore-end

// After
export function Example() {
  return (
    <HStack gap={2}>
      <Badge text="One" />
      <Badge text="Two" />
    </HStack>
  )
}
