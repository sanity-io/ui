import {Button, Menu} from '@sanity/ui'
import {useRef} from 'react'

// A Menu.Submenu groups related actions behind one item. Its Menu.Trigger holds the
// item label, and its nested Menu.Content has its own name. The submenu renders its own
// chevron, so the trigger's Menu.Button has none.
// Menu does not close itself. Keep a ref to the root Menu.Content and call hidePopover()
// in each item's handler.
export function Example({
  onAddImage,
  onAddDocument,
  onAddText,
}: {
  onAddImage: () => void
  onAddDocument: () => void
  onAddText: () => void
}) {
  const contentRef = useRef<HTMLDivElement>(null)

  function choose(action: () => void) {
    action()
    contentRef.current?.hidePopover()
  }

  return (
    <Menu>
      <Menu.Trigger>
        <Button text="Add" level="secondary" />
      </Menu.Trigger>
      <Menu.Content aria-label="Add" ref={contentRef}>
        <Menu.Submenu>
          <Menu.Trigger>
            <Menu.Button text="Media" />
          </Menu.Trigger>
          <Menu.Content aria-label="Media">
            <Menu.Button text="Image" onClick={() => choose(onAddImage)} />
            <Menu.Button text="Document" onClick={() => choose(onAddDocument)} />
          </Menu.Content>
        </Menu.Submenu>
        <Menu.Divider />
        <Menu.Button text="Text block" onClick={() => choose(onAddText)} />
      </Menu.Content>
    </Menu>
  )
}
