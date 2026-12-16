import { Heading, Text, VStack } from '@sanity/ui'

// correct — gap is the only spacing control
export function Correct() {
  return (
    <VStack gap={4}>
      <Heading as="h2">Title</Heading>
      <Text>Body text</Text>
    </VStack>
  )
}

// wrong — TS2322: padding and alignItems do not exist on VStack
export function Wrong() {
  return (
    <VStack gap={4} padding={4} alignItems="center">
      ...
    </VStack>
  )
}
