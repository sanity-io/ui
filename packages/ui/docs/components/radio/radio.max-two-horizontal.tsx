import {Box, HStack, Radio, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ three or more radios side by side in a row
// @audit-ignore-end
// ✓ two options may sit in a row. Stack three or more vertically
export function Example() {
  return (
    <fieldset>
      <Text as="legend" weight="medium">
        Email updates
      </Text>
      <Box marginTop={3}>
        <HStack gap={4}>
          <HStack gap={2}>
            <Radio id="answer-yes" name="answer" value="yes" />
            <Text as="label" htmlFor="answer-yes">
              Yes
            </Text>
          </HStack>
          <HStack gap={2}>
            <Radio id="answer-no" name="answer" value="no" />
            <Text as="label" htmlFor="answer-no">
              No
            </Text>
          </HStack>
        </HStack>
      </Box>
    </fieldset>
  )
}
