import {Heading, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Heading as="h2" size={2}>Team members.</Heading>
// @audit-ignore-end
// ✓ no period on a heading. A question heading ends with a question mark.
export function Example() {
  return (
    <VStack gap={3}>
      <Heading as="h2" size={2}>
        Team members
      </Heading>
      <Heading as="h2" size={2}>
        Who can edit this?
      </Heading>
      <Text size={1}>Select a name to see their role.</Text>
    </VStack>
  )
}
