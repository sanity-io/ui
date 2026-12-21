import {Flex, Hotkeys, Text} from '@sanity/ui'
import {useSyncExternalStore} from 'react'

// navigator does not exist during server rendering, so the server snapshot is Ctrl.
// The client reads the real platform, and a Mac switches to ⌘ without a hydration mismatch.
const subscribe = () => () => {}
const isMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent)

function useModifierKey() {
  return useSyncExternalStore(
    subscribe,
    () => (isMac() ? '⌘' : 'Ctrl'),
    () => 'Ctrl',
  )
}

// @audit-ignore-start
// ✗ key caps alone don't say what the shortcut does
export function Wrong() {
  return <Hotkeys keys={['⌘', 'S']} />
}
// @audit-ignore-end

// ✓ detect the platform at runtime, after mount, and pair the key caps with the action
export function Example() {
  const modifier = useModifierKey()
  return (
    <Flex alignItems="center" justifyContent="space-between" gap={3}>
      <Text size={1}>Save</Text>
      <Hotkeys keys={[modifier, 'S']} />
    </Flex>
  )
}
