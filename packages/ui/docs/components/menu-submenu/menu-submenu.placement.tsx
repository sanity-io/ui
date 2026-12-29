import {Button, Menu} from '@sanity/ui'
import {useRef} from 'react'

// @audit-ignore-start
// ✗ a nested Menu.Content with no placement, which uses right-start by default and can run off the edge of a narrow **panel**
// @audit-ignore-end
// ✓ placement and portal on the nested Menu.Content
export function Example({
  onAddImage,
  onAddDocument,
}: {
  onAddImage: () => void
  onAddDocument: () => void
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
        <Button level="tertiary" text="Add" />
      </Menu.Trigger>
      <Menu.Content ref={contentRef} aria-label="Add">
        <Menu.Submenu>
          <Menu.Trigger>
            <Menu.Button text="Media" />
          </Menu.Trigger>
          <Menu.Content aria-label="Media" placement="left-start" portal>
            <Menu.Button text="Image" onClick={() => choose(onAddImage)} />
            <Menu.Button text="Document" onClick={() => choose(onAddDocument)} />
          </Menu.Content>
        </Menu.Submenu>
      </Menu.Content>
    </Menu>
  )
}
