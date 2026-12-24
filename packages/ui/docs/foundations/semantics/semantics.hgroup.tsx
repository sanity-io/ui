import {Eyebrow, Heading, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ The Eyebrow and its Heading are siblings with no shared group
export function Wrong() {
  return (
    <VStack gap={2}>
      <Eyebrow>Billing</Eyebrow>
      <Heading as="h2">Plans and invoices</Heading>
    </VStack>
  )
}
// @audit-ignore-end

// ✓ The Eyebrow and its Heading share one hgroup
export function Correct() {
  return (
    <VStack as="hgroup" gap={2}>
      <Eyebrow>Billing</Eyebrow>
      <Heading as="h2">Plans and invoices</Heading>
    </VStack>
  )
}
