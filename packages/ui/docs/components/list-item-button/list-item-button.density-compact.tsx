import {List} from '@sanity/ui'

export function Wrong() {
  // ✗ TS error: List.ItemButton has no compact density
  // @ts-expect-error List.ItemButton has no compact density
  const row = <List.ItemButton density="compact" text="Sidebar item" />
  return (
    <List>
      <List.Item>{row}</List.Item>
    </List>
  )
}

// ✓ regular is the default, and it suits sidebars and panels
export function Example() {
  return (
    <List>
      <List.Item>
        <List.ItemButton density="regular" text="Sidebar item" />
      </List.Item>
    </List>
  )
}
