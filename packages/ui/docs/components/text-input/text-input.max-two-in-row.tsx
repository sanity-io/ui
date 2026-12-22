import {Flex, Text, TextInput} from '@sanity/ui'

// @audit-ignore-start
// ✗ four TextInputs side by side in one row
// @audit-ignore-end
// ✓ at most two TextInputs in a row. Stack the rest vertically
export function Example() {
  return (
    <Flex gap={3}>
      <Flex flexDirection="column" gap={2} flexGrow={1}>
        <Text as="label" htmlFor="first-name">
          First name
        </Text>
        <TextInput id="first-name" />
      </Flex>
      <Flex flexDirection="column" gap={2} flexGrow={1}>
        <Text as="label" htmlFor="last-name">
          Last name
        </Text>
        <TextInput id="last-name" />
      </Flex>
    </Flex>
  )
}
