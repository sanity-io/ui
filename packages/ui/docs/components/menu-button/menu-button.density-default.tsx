import {Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ density="compact" on Menu.Button, which is not a valid choice for it
// @audit-ignore-end
// ✓ leave density at its default, which is loose
export function Example({onRename}: {onRename: () => void}) {
  return <Menu.Button text="Rename" onClick={onRename} />
}
