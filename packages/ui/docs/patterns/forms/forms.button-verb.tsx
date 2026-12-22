import {Button, Flex} from '@sanity/ui'

// @audit-ignore-start
// ✗ A creating verb on a rename, and a saving verb on a delete
export function Wrong({onRename, onDelete}: {onRename: () => void; onDelete: () => void}) {
  return (
    <Flex gap={2}>
      <Button text="Create project" onClick={onRename} />
      <Button text="Save changes" tone="critical" onClick={onDelete} />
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
