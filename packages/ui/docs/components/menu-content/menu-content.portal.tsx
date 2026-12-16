import {Button, Menu} from '@sanity/ui'

// ✗ a Menu inside an ancestor with transform, which can misplace the list
// ✓ portal on Menu.Content renders the list into document.body
export function Example({onEdit}: {onEdit: () => void}) {
  return (
    <div style={{transform: 'translateZ(0)'}}>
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
