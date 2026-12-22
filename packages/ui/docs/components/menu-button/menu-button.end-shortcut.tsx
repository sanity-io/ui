import {KBD, Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Menu.Button end={CopyIcon} /> passes a component, not an element
// @audit-ignore-end
// ✓ end takes an element, such as a shortcut
export function Example({onDuplicate}: {onDuplicate: () => void}) {
  return <Menu.Button text="Duplicate" end={<KBD text="⌘D" />} onClick={onDuplicate} />
}
