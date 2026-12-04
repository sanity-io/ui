import { Box, Card, Heading, Text } from '@sanity/ui'

// wrong — an inner Box re-spaces the Card
export function Wrong1() {
  return (
    <Card>
      <Box paddingTop={2}>
        <Text>Body</Text>
      </Box>
    </Card>
  )
}

// wrong — padding is not a Card prop, so this is a TypeScript error
export function Wrong2() {
  return (
    <Card padding={4}>
      <Heading as="h2">Title</Heading>
    </Card>
  )
}
