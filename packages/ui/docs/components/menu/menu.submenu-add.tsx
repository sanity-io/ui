import {Button, Menu} from '@sanity/ui'

// A Menu.Submenu groups related actions behind one item. Its Menu.Trigger holds the
// item label, and its nested Menu.Content has its own name. The submenu renders its own
// chevron, so the trigger's Menu.Button has none.
export function AddMenu({
  onAddImage,
  onAddDocument,
  onAddText,
}: {
  onAddImage: () => void
  onAddDocument: () => void
  onAddText: () => void
}) {
  return (
    <Menu>
      <Menu.Trigger>
        <Button text="Add" level="secondary" />
      </Menu.Trigger>
      <Menu.Content aria-label="Add">
        <Menu.Submenu>
          <Menu.Trigger>
            <Menu.Button text="Media" />
          </Menu.Trigger>
          <Menu.Content aria-label="Media">
            <Menu.Button text="Image" onClick={onAddImage} />
            <Menu.Button text="Document" onClick={onAddDocument} />
          </Menu.Content>
        </Menu.Submenu>
        <Menu.Divider />
        <Menu.Button text="Text block" onClick={onAddText} />
      </Menu.Content>
    </Menu>
  )
}
