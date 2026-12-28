// VStack is exported from '@sanity/ui' as VStack. There is no Stack export.
import {Heading, Text, VStack} from '@sanity/ui'

// correct — gap is the only spacing control
export function Example() {
  return (
    <VStack gap={4}>
      <Heading as="h2">Title</Heading>
      <Text>Body text</Text>
    </VStack>
  )
}

// @audit-ignore-start
// wrong — TS2322: padding and alignItems do not exist on VStack
export function Wrong() {
  return (
    // @ts-expect-error padding and alignItems are not VStack props
    <VStack gap={4} padding={4} alignItems="center">
      <Heading as="h2">Title</Heading>
      <Text>Body text</Text>
    </VStack>
  )
}
// @audit-ignore-end
