import {Button, Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Menu.Content role="listbox"> replaces the role="menu" that Menu sets
// @audit-ignore-end
// ✓ leave role alone. The inner surface sets role="menu"
export function Example({onEdit}: {onEdit: () => void}) {
  return (
    <Menu>
      <Menu.Trigger>
        <Button text="Options" />
      </Menu.Trigger>
      <Menu.Content aria-label="Options">
        <Menu.Button text="Edit" onClick={onEdit} />
      </Menu.Content>
    </Menu>
  )
}
