import {CopyIcon} from '@sanity/icons/Copy'
import {EditIcon} from '@sanity/icons/Edit'
import {EllipsisHorizontalIcon} from '@sanity/icons/EllipsisHorizontal'
import {TrashIcon} from '@sanity/icons/Trash'
import {Icon, IconButton, Menu, Tooltip} from '@sanity/ui'
import {useRef} from 'react'

// A "more options" menu on a row. The IconButton in Menu.Trigger opens the menu, and a Tooltip
// around it names the button. Each action is a Menu.Button, and Menu.Divider separates the
// destructive action from the edit actions.
export function Example({
  onEdit,
  onDuplicate,
  onDelete,
}: {
  onEdit: () => void
  onDuplicate: () => void
  onDelete: () => void
}) {
  const contentRef = useRef<HTMLDivElement>(null)

  // Menu does not close itself. Close it with hidePopover() after an item is chosen.
  function choose(action: () => void) {
    action()
    contentRef.current?.hidePopover()
  }

  return (
    <Menu>
      <Menu.Trigger>
        <Tooltip content="Show document actions">
          <IconButton icon={EllipsisHorizontalIcon} aria-label="Document actions" />
        </Tooltip>
      </Menu.Trigger>
      <Menu.Content ref={contentRef} aria-label="Document actions">
        <Menu.Button
          text="Edit"
          start={<Icon icon={EditIcon} size={1} />}
          onClick={() => choose(onEdit)}
        />
        <Menu.Button
          text="Duplicate"
          start={<Icon icon={CopyIcon} size={1} />}
          onClick={() => choose(onDuplicate)}
        />
        <Menu.Divider />
        <Menu.Button
          text="Delete"
          tone="critical"
          start={<Icon icon={TrashIcon} size={1} />}
          onClick={() => choose(onDelete)}
        />
      </Menu.Content>
    </Menu>
  )
}
