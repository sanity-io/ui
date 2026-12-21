import {Box, Checkbox, HStack, Text, VStack} from '@sanity/ui'

// ✓ a fieldset and legend name the group. Each Checkbox still has its own label
export function Example() {
  return (
    <fieldset>
      <Text as="legend" weight="medium">
        Email me about
      </Text>
      <Box marginTop={3}>
        <VStack gap={2}>
          <HStack gap={2}>
            <Checkbox id="notify-comments" name="notify" value="comments" />
            <Text as="label" htmlFor="notify-comments">
              Comments on my documents
            </Text>
          </HStack>
          <HStack gap={2}>
            <Checkbox id="notify-mentions" name="notify" value="mentions" />
            <Text as="label" htmlFor="notify-mentions">
              Mentions
            </Text>
          </HStack>
        </VStack>
      </Box>
    </fieldset>
  )
}
