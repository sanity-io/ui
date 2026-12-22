import {List} from '@sanity/ui'

// @audit-ignore-start
// ✗ List.Item takes no spacing props. Use the row's own children, or a List.ItemButton.
export function Wrong() {
  // @ts-expect-error List.Item has no paddingX prop
  const row = <List.Item paddingX={2}>Inbox</List.Item>
  return <List>{row}</List>
}
// @audit-ignore-end

// ✓ List.ItemButton is the row. Its density sets the spacing.
export function Example() {
  return (
    <List>
      <List.Item>
        <List.ItemButton text="Inbox" density="regular" />
      </List.Item>
    </List>
  )
}
