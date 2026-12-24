import {Heading, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ An h3 follows an h1, skipping h2
export function Wrong() {
  return (
    <VStack gap={4}>
      <Heading as="h1">Billing</Heading>
      <Heading as="h3" size={1}>
        Payment method
      </Heading>
    </VStack>
  )
}
// @audit-ignore-end

// ✓ Each heading is at most one level deeper than the one before
export function Correct() {
  return (
    <VStack gap={4}>
      <Heading as="h1">Billing</Heading>
      <Heading as="h2" size={1}>
        Payment method
      </Heading>
    </VStack>
  )
}
