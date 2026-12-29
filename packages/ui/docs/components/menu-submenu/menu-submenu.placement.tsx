import {Button, Menu} from '@sanity/ui'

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
  return (
    <Menu>
      <Menu.Trigger>
        <Button level="tertiary" text="Add" />
      </Menu.Trigger>
      <Menu.Content aria-label="Add">
        <Menu.Submenu>
          <Menu.Trigger>
            <Menu.Button text="Media" />
          </Menu.Trigger>
          <Menu.Content aria-label="Media" placement="left-start" portal>
            <Menu.Button text="Image" onClick={onAddImage} />
            <Menu.Button text="Document" onClick={onAddDocument} />
          </Menu.Content>
        </Menu.Submenu>
      </Menu.Content>
    </Menu>
  )
}
