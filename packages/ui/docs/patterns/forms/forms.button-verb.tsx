import {Button, Flex} from '@sanity/ui'

// @audit-ignore-start
// ✗ Submit, OK and Done do not say what will happen
export function Wrong() {
  return (
    <Flex gap={2}>
      <Button text="Submit" level="primary" />
      <Button text="OK" />
      <Button text="Done" />
    </Flex>
  )
}
// @audit-ignore-end

// ✓ Each label is a verb that says what will happen
export function Correct() {
  return (
    <Flex gap={2}>
      <Button text="Create project" level="primary" />
      <Button text="Save changes" />
      <Button text="Send invitation" />
    </Flex>
  )
}
