import { Button, HStack } from '@sanity/ui'

// correct — gap is the only spacing control
export function Correct() {
  return (
    <HStack gap={3}>
      <Button text="Save" />
      <Button level="tertiary" text="Cancel" />
    </HStack>
  )
}

// wrong — TS2322: alignItems and padding do not exist on HStack
export function Wrong() {
  return (
    <HStack gap={3} padding={4}>
      ...
    </HStack>
  )
}
