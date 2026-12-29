import {EditIcon} from '@sanity/icons/Edit'
import {TrashIcon} from '@sanity/icons/Trash'
import {Icon, Menu} from '@sanity/ui'

// Menu.Divider separates the edit actions from the destructive one.
export function Example({onEdit, onDelete}: {onEdit: () => void; onDelete: () => void}) {
  return (
    <Menu.Content aria-label="Document actions">
      <Menu.Button start={<Icon icon={EditIcon} size={1} />} text="Edit" onClick={onEdit} />
      <Menu.Divider />
      <Menu.Button
        start={<Icon icon={TrashIcon} size={1} />}
        text="Delete"
        tone="critical"
        onClick={onDelete}
      />
    </Menu.Content>
  )
}
