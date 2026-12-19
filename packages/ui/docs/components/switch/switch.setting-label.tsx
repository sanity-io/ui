import {HStack, Switch, Text, VStack} from '@sanity/ui'

// ✗ "Enable Bluetooth" describes the action, not the setting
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
