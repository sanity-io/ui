import {EditIcon} from '@sanity/icons/Edit'
import {TrashIcon} from '@sanity/icons/Trash'
import {Button, Icon, Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Button placed directly in Menu.Content breaks the menu role pattern
// @audit-ignore-end
// ✓ each action is a Menu.Button, and the content holds only menu parts
export function Example({onEdit, onDelete}: {onEdit: () => void; onDelete: () => void}) {
  return (
    <Menu>
      <Menu.Trigger>
        <Button level="tertiary" text="Actions" />
      </Menu.Trigger>
      <Menu.Content aria-label="Actions">
        <Menu.Button start={<Icon icon={EditIcon} size={1} />} text="Edit" onClick={onEdit} />
        <Menu.Button
          start={<Icon icon={TrashIcon} size={1} />}
          text="Delete"
          tone="critical"
          onClick={onDelete}
        />
      </Menu.Content>
    </Menu>
  )
}
