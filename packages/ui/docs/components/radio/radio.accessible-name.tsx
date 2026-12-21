import {Box, HStack, Radio, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Radio name="size" value="small" />. With no name, it is announced as an unlabeled radio button
// @audit-ignore-end
// ✓ link a visible label with id and htmlFor
// ✓ or use aria-label when there is no visible text to link
export function Example() {
  return (
    <VStack gap={4}>
      <fieldset>
        <Text as="legend" weight="medium">
          Size
        </Text>
        <Box marginTop={3}>
          <VStack gap={2}>
            <HStack gap={2}>
              <Radio id="size-small" name="size" value="small" />
              <Text as="label" htmlFor="size-small">
                Small
              </Text>
            </HStack>
            <HStack gap={2}>
              <Radio id="size-large" name="size" value="large" />
              <Text as="label" htmlFor="size-large">
                Large
              </Text>
            </HStack>
          </VStack>
        </Box>
      </fieldset>
      <Radio name="swatch" value="red" aria-label="Red" />
    </VStack>
  )
}
