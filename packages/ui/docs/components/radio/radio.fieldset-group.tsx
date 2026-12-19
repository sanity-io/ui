import {Box, HStack, Radio, Text, VStack} from '@sanity/ui'

// ✓ a fieldset and legend label the group. Each Radio keeps its own label
export function Example() {
  return (
    <fieldset>
      <Text as="legend" weight="medium">
        Billing period
      </Text>
      <Box marginTop={3}>
        <VStack gap={2}>
          <HStack gap={2}>
            <Radio id="billing-monthly" name="billing" value="monthly" defaultChecked />
            <Text as="label" htmlFor="billing-monthly">
              Monthly
            </Text>
          </HStack>
          <HStack gap={2}>
            <Radio id="billing-yearly" name="billing" value="yearly" />
            <Text as="label" htmlFor="billing-yearly">
              Yearly
            </Text>
          </HStack>
        </VStack>
      </Box>
    </fieldset>
  )
}
