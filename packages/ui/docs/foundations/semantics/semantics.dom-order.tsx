import {Flex, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ row-reverse shows "Save" first, but the DOM and tab order put "Cancel" first
export function Wrong() {
  return (
    <Flex gap={2} flexDirection="row-reverse">
      <Text>Cancel</Text>
      <Text>Save</Text>
    </Flex>
  )
}
// @audit-ignore-end

// ✓ The DOM order matches the visual order
export function Correct() {
  return (
    <Flex gap={2}>
      <Text>Cancel</Text>
      <Text>Save</Text>
    </Flex>
  )
}
