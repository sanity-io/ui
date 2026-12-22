import {Flex, Spinner, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ a bare Spinner doesn't say what is loading. Its only name is "Loading...".
export function Wrong() {
  return <Spinner />
}
// @audit-ignore-end

// ✓ a visible label says what is loading
export function Example() {
  return (
    <Flex alignItems="center" gap={2}>
      <Spinner />
      <Text size={1}>Loading documents…</Text>
    </Flex>
  )
}
