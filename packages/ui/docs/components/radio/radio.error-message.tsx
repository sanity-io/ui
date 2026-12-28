import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Box, Flex, HStack, Icon, Radio, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Radio hasError />. Radio has no error state
// @audit-ignore-end
// ✓ show a message near the group and link each Radio to it with aria-describedby
export function Example() {
  return (
    <fieldset>
      <Text as="legend" weight="medium">
        Delivery
      </Text>
      <Box marginTop={3}>
        <VStack gap={2}>
          <HStack gap={2}>
            <Radio
              id="delivery-standard"
              name="delivery"
              value="standard"
              aria-describedby="delivery-error"
            />
            <Text as="label" htmlFor="delivery-standard">
              Standard
            </Text>
          </HStack>
          <HStack gap={2}>
            <Radio
              id="delivery-express"
              name="delivery"
              value="express"
              aria-describedby="delivery-error"
            />
            <Text as="label" htmlFor="delivery-express">
              Express
            </Text>
          </HStack>
          <Flex alignItems="center" gap={2}>
            <Icon icon={ErrorOutlineIcon} tone="critical" />
            <Text id="delivery-error" size={1} tone="critical">
              Choose a delivery option.
            </Text>
          </Flex>
        </VStack>
      </Box>
    </fieldset>
  )
}
