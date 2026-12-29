import {EditIcon} from '@sanity/icons/Edit'
import {TrashIcon} from '@sanity/icons/Trash'
import {Button, Icon, Menu} from '@sanity/ui'
import {useRef} from 'react'

// @audit-ignore-start
// ✗ a Button placed directly in Menu.Content breaks the menu role pattern
// @audit-ignore-end
// ✓ each action is a Menu.Button, and the content holds only menu parts
export function Example({onEdit, onDelete}: {onEdit: () => void; onDelete: () => void}) {
  const contentRef = useRef<HTMLDivElement>(null)

  // Menu does not close itself. Close it with hidePopover() after an item is chosen.
  function choose(action: () => void) {
    action()
    contentRef.current?.hidePopover()
  }

  return (
    <Menu>
      <Menu.Trigger>
        <Button level="tertiary" text="Actions" />
      </Menu.Trigger>
      <Menu.Content ref={contentRef} aria-label="Actions">
        <Menu.Button
          start={<Icon icon={EditIcon} size={1} />}
          text="Edit"
          onClick={() => choose(onEdit)}
        />
        <Menu.Button
          start={<Icon icon={TrashIcon} size={1} />}
          text="Delete"
          tone="critical"
          onClick={() => choose(onDelete)}
        />
      </Menu.Content>
    </Menu>
  )
}
