// HStack is exported from '@sanity/ui' as HStack. There is no Stack export.
import {Button, HStack} from '@sanity/ui'

// correct — gap is the only spacing control, and a row of buttons uses gap 2
export function Example() {
  return (
    <HStack gap={2}>
      <Button level="primary" text="Save" />
      <Button level="tertiary" text="Cancel" />
    </HStack>
  )
}

// @audit-ignore-start
// wrong — TS2322: alignItems and padding do not exist on HStack
export function Wrong() {
  return (
    // @ts-expect-error padding is not an HStack prop
    <HStack gap={3} padding={4}>
      <Button level="primary" text="Save" />
      <Button level="tertiary" text="Cancel" />
    </HStack>
  )
}
// @audit-ignore-end
