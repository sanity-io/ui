import {Box, Card, Heading, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ an inner Box re-spaces the Card
export function InnerBoxExample() {
  return (
    <Card>
      <Box paddingTop={2}>
        <Text>Body</Text>
      </Box>
    </Card>
  )
}
// @audit-ignore-end

// @audit-ignore-start
// ✗ padding is not a Card prop
export function PaddingPropExample() {
  return (
    // @ts-expect-error padding is not a Card prop
    <Card padding={4}>
      <Heading as="h2">Title</Heading>
    </Card>
  )
}
// @audit-ignore-end
