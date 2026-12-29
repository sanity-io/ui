import {Box, Button, Menu} from '@sanity/ui'
import {useRef} from 'react'

// @audit-ignore-start
// ✗ a Menu inside an ancestor with transform, which can misplace the list
// @audit-ignore-end
// ✓ portal on Menu.Content renders the list into document.body
export function Example({onEdit, onDuplicate}: {onEdit: () => void; onDuplicate: () => void}) {
  const contentRef = useRef<HTMLDivElement>(null)

  // Menu does not close itself. Close it with hidePopover() after an item is chosen.
  function choose(action: () => void) {
    action()
    contentRef.current?.hidePopover()
  }

  return (
    <Box>
      <Menu>
        <Menu.Trigger>
          <Button level="tertiary" text="Options" />
        </Menu.Trigger>
        <Menu.Content ref={contentRef} aria-label="Options" portal>
          <Menu.Button text="Edit" onClick={() => choose(onEdit)} />
          <Menu.Button text="Duplicate" onClick={() => choose(onDuplicate)} />
        </Menu.Content>
      </Menu>
    </Box>
  )
}
