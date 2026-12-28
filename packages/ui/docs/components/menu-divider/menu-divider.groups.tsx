import {Menu} from '@sanity/ui'

// Menu.Divider separates the edit actions from the destructive one.
export function Example({onEdit, onDelete}: {onEdit: () => void; onDelete: () => void}) {
  return (
    <Menu.Content aria-label="Document actions">
      <Menu.Button text="Edit" onClick={onEdit} />
      <Menu.Divider />
      <Menu.Button text="Delete" tone="critical" onClick={onDelete} />
    </Menu.Content>
  )
}
