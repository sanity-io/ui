// correct — gap is the only spacing control
<HStack gap={3}>
  <Button text="Save" />
  <Button level="tertiary" text="Cancel" />
</HStack>

// wrong — TS2322: alignItems and padding do not exist on HStack
<HStack gap={3} padding={4}>
  ...
</HStack>
