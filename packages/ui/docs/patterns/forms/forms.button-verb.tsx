import {Button, Flex} from '@sanity/ui'

// ✗ Submit, OK and Done do not say what will happen
export function Wrong() {
  return (
    <Flex gap={2}>
      <Button text="Submit" tone="primary" />
      <Button text="OK" />
      <Button text="Done" />
    </Flex>
  )
}

// ✓ Each label is a verb that says what will happen
export function Correct() {
  return (
    <Flex gap={2}>
      <Button text="Create project" tone="primary" />
      <Button text="Save changes" />
      <Button text="Send invitation" />
    </Flex>
  )
}
