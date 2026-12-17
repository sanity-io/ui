import {CopyIcon} from '@sanity/icons/Copy'
import {EditIcon} from '@sanity/icons/Edit'
import {EllipsisHorizontalIcon} from '@sanity/icons/EllipsisHorizontal'
import {TrashIcon} from '@sanity/icons/Trash'
import {Icon, IconButton, Menu} from '@sanity/ui'

// A "more options" menu on a row. The IconButton in Menu.Trigger opens the menu. Each action
// is a Menu.Button, and Menu.Divider separates the destructive action from the edit actions.
export function RowActions({
  onEdit,
  onDuplicate,
  onDelete,
}: {
  onEdit: () => void
  onDuplicate: () => void
  onDelete: () => void
}) {
  return (
    <Menu>
      <Menu.Trigger>
        <IconButton icon={EllipsisHorizontalIcon} aria-label="Document actions" />
      </Menu.Trigger>
      <Menu.Content aria-label="Document actions">
        <Menu.Button text="Edit" start={<Icon icon={EditIcon} size={1} />} onClick={onEdit} />
        <Menu.Button
          text="Duplicate"
          start={<Icon icon={CopyIcon} size={1} />}
          onClick={onDuplicate}
        />
        <Menu.Divider />
        <Menu.Button
          text="Delete"
          tone="critical"
          start={<Icon icon={TrashIcon} size={1} />}
          onClick={onDelete}
        />
      </Menu.Content>
    </Menu>
  )
}
