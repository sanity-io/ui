import {Heading, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Heading as="h2" size={4}>$12,400</Heading> for a stat value with no section
// @audit-ignore-end
// ✓ the Heading labels a section, and Text sets the stat's visual size
export function Example() {
  return (
    <VStack gap={2}>
      <Heading as="h2" size={1}>
        Revenue
      </Heading>
      <Text size={4} weight="bold">
        $12,400
      </Text>
    </VStack>
  )
}
