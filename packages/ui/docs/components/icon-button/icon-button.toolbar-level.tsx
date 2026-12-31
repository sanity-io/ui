import {AddIcon} from '@sanity/icons/Add'
import {EditIcon} from '@sanity/icons/Edit'
import {TrashIcon} from '@sanity/icons/Trash'
import {Flex, IconButton, Tooltip} from '@sanity/ui'

// @audit-ignore-start
// ✗ every IconButton at the default level, which gives the toolbar a loud, uniform weight
// @audit-ignore-end
// ✓ tertiary for toolbar actions. Add, the single most important action in the group, keeps the default level
export function Example({
  onAdd,
  onEdit,
  onDelete,
}: {
  onAdd: () => void
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <Flex gap={1}>
      <Tooltip content="Add item">
        <IconButton icon={AddIcon} aria-label="Add item" level="tertiary" onClick={onAdd} />
      </Tooltip>
      <Tooltip content="Edit item">
        <IconButton icon={EditIcon} aria-label="Edit item" level="tertiary" onClick={onEdit} />
      </Tooltip>
      <Tooltip content="Delete item">
        <IconButton
          icon={TrashIcon}
          aria-label="Delete item"
          level="tertiary"
          tone="critical"
          onClick={onDelete}
        />
      </Tooltip>
    </Flex>
  )
}
