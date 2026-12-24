import {Heading, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ Two h1 elements on one page
export function Wrong() {
  return (
    <VStack gap={4}>
      <Heading as="h1">Members</Heading>
      <Heading as="h1" size={1}>
        Invite a member
      </Heading>
    </VStack>
  )
}
// @audit-ignore-end

// ✓ One h1 for the page title. The section heading is an h2.
export function Correct() {
  return (
    <VStack gap={4}>
      <Heading as="h1">Members</Heading>
      <Heading as="h2" size={1}>
        Invite a member
      </Heading>
    </VStack>
  )
}
