import {Button, Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Menu.Button onClick={() => { onEdit(); contentRef.current?.hidePopover() }}>
//   Menu has already closed by then, so hidePopover() throws an InvalidStateError
// @audit-ignore-end
// ✓ the handler only runs the action, and Menu closes itself
export function Example({onEdit, onDuplicate}: {onEdit: () => void; onDuplicate: () => void}) {
  return (
    <Menu>
      <Menu.Trigger>
        <Button level="tertiary" text="Options" />
      </Menu.Trigger>
      <Menu.Content aria-label="Options">
        <Menu.Button text="Edit" onClick={onEdit} />
        <Menu.Button text="Duplicate" onClick={onDuplicate} />
      </Menu.Content>
    </Menu>
  )
}
