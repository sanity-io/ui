import {Heading, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Heading as="h2" size={2}>We found three documents you can edit.</Heading>
// @audit-ignore-end
// ✓ a short fragment that names the section
export function Example() {
  return (
    <VStack gap={4}>
      <Heading as="h2" size={2}>
        Editable documents
      </Heading>
      <Heading as="h3" size={1}>
        Recent changes
      </Heading>
    </VStack>
  )
}
