import {CopyIcon} from '@sanity/icons/Copy'
import {EditIcon} from '@sanity/icons/Edit'
import {EllipsisHorizontalIcon} from '@sanity/icons/EllipsisHorizontal'
import {TrashIcon} from '@sanity/icons/Trash'
import {Icon, IconButton, Menu, Tooltip} from '@sanity/ui'

// A "more options" menu on a row. The IconButton in Menu.Trigger opens the menu. Its aria-label
// gives it an accessible name, and the Tooltip around it shows that label to sighted users on hover
// and focus. Each action is a Menu.Button, and Menu.Divider separates the destructive action from
// the edit actions. Menu closes itself when an action is chosen.
export function Example({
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
        <Tooltip content="Show document actions">
          <IconButton
            icon={EllipsisHorizontalIcon}
            level="tertiary"
            aria-label="Show document actions"
          />
        </Tooltip>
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
