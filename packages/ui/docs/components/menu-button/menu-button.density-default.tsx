import {Menu} from '@sanity/ui'

// ✗ density="compact" on Menu.Button, which is not a valid choice for it
// ✓ leave density at its default, which is loose
export function Example({onRename}: {onRename: () => void}) {
  return <Menu.Button text="Rename" onClick={onRename} />
}
