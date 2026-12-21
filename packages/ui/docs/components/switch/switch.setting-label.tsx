import {HStack, Switch, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ "Enable Bluetooth" describes the action, not the setting
// @audit-ignore-end
// ✓ "Bluetooth", the setting the switch turns on and off
export function Example() {
  return (
    <VStack gap={3}>
      <HStack gap={2}>
        <Switch id="bluetooth" />
        <Text as="label" htmlFor="bluetooth">
          Bluetooth
        </Text>
      </HStack>
    </VStack>
  )
}
