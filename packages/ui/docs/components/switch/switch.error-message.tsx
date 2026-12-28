import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Flex, HStack, Icon, Switch, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Switch hasError /> with no message
// @audit-ignore-end
// ✓ show a visible message and link it with aria-describedby
export function Example() {
  return (
    <VStack gap={2}>
      <HStack gap={2}>
        <Switch id="two-factor" hasError aria-describedby="two-factor-error" />
        <Text as="label" htmlFor="two-factor">
          Two-factor sign-in
        </Text>
      </HStack>
      <Flex alignItems="center" gap={2}>
        <Icon icon={ErrorOutlineIcon} tone="critical" />
        <Text id="two-factor-error" size={1} tone="critical">
          Add a recovery method before you turn this on.
        </Text>
      </Flex>
    </VStack>
  )
}
