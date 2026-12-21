import {Flex, Hotkeys, Text} from '@sanity/ui'

function isMac() {
  return /Mac|iPhone|iPad/.test(navigator.userAgent)
}

// ✗ key caps alone don't say what the shortcut does
export function Wrong() {
  return <Hotkeys keys={['⌘', 'S']} />
}

// ✓ detect the platform at runtime, and pair the key caps with the action
export function Example() {
  const modifier = isMac() ? '⌘' : 'Ctrl'
  return (
    <Flex alignItems="center" justifyContent="space-between" gap={3}>
      <Text size={1}>Save</Text>
      <Hotkeys keys={[modifier, 'S']} />
    </Flex>
  )
}
