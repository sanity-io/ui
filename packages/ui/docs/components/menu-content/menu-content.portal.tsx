import {Box, Button, Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Menu inside an ancestor with transform, which can misplace the list
// @audit-ignore-end
// ✓ portal on Menu.Content renders the list into document.body
export function Example({onEdit, onDuplicate}: {onEdit: () => void; onDuplicate: () => void}) {
  return (
    <Box>
      <Menu>
        <Menu.Trigger>
          <Button level="tertiary" text="Options" />
        </Menu.Trigger>
        <Menu.Content aria-label="Options" portal>
          <Menu.Button text="Edit" onClick={onEdit} />
          <Menu.Button text="Duplicate" onClick={onDuplicate} />
        </Menu.Content>
      </Menu>
    </Box>
  )
}
