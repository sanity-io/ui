import {Button, Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Button placed directly in Menu.Content breaks the menu role pattern
// @audit-ignore-end
// ✓ each action is a Menu.Button, and the content holds only menu parts
export function Example({onEdit, onDelete}: {onEdit: () => void; onDelete: () => void}) {
  return (
    <Menu>
      <Menu.Trigger>
        <Button text="Actions" />
      </Menu.Trigger>
      <Menu.Content aria-label="Actions">
        <Menu.Button text="Edit" onClick={onEdit} />
        <Menu.Button text="Delete" tone="critical" onClick={onDelete} />
      </Menu.Content>
    </Menu>
  )
}
