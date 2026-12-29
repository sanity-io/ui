import {Button, Menu} from '@sanity/ui'
import {useRef} from 'react'

// @audit-ignore-start
// ✗ <Menu.Content role="listbox"> replaces the role="menu" that Menu sets
// @audit-ignore-end
// ✓ leave role alone. The inner surface sets role="menu"
export function Example({onEdit, onDuplicate}: {onEdit: () => void; onDuplicate: () => void}) {
  const contentRef = useRef<HTMLDivElement>(null)

  // Menu does not close itself. Close it with hidePopover() after an item is chosen.
  function choose(action: () => void) {
    action()
    contentRef.current?.hidePopover()
  }

  return (
    <Menu>
      <Menu.Trigger>
        <Button level="tertiary" text="Options" />
      </Menu.Trigger>
      <Menu.Content ref={contentRef} aria-label="Options">
        <Menu.Button text="Edit" onClick={() => choose(onEdit)} />
        <Menu.Button text="Duplicate" onClick={() => choose(onDuplicate)} />
      </Menu.Content>
    </Menu>
  )
}
