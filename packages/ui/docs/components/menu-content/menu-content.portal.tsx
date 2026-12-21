import {Button, Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Menu inside an ancestor with transform, which can misplace the list
// @audit-ignore-end
// ✓ portal on Menu.Content renders the list into document.body
export function Example({onEdit}: {onEdit: () => void}) {
  return (
    <div>
      <Menu>
        <Menu.Trigger>
          <Button text="Options" />
        </Menu.Trigger>
        <Menu.Content aria-label="Options" portal>
          <Menu.Button text="Edit" onClick={onEdit} />
        </Menu.Content>
      </Menu>
    </div>
  )
}
