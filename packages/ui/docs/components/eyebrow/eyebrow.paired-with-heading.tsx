import {Eyebrow, Heading, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Eyebrow> alone, with no Heading that it categorizes
// @audit-ignore-end
// ✓ the Eyebrow sits directly above its Heading, in an hgroup with a small gap
export function Example() {
  return (
    <VStack as="hgroup" gap={2}>
      <Eyebrow>Case study</Eyebrow>
      <Heading as="h2" size={3}>
        How we redesigned the checkout
      </Heading>
    </VStack>
  )
}
