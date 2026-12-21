import {Checkbox, HStack, Text} from '@sanity/ui'

// ✗ <Text as="label">Don't send me weekly digests</Text>. Checked means "don't"
// ✓ map the checked state to the positive action
export function Example() {
  return (
    <HStack gap={2}>
      <Checkbox id="weekly-digest" />
      <Text as="label" htmlFor="weekly-digest">
        Send me weekly digests
      </Text>
    </HStack>
  )
}
