import {SearchIcon} from '@sanity/icons/Search'
import {Icon, List} from '@sanity/ui'

export function Wrong() {
  // ✗ TS2322: start takes a rendered element, not a component
  // @ts-expect-error start takes a rendered element, not a component
  const row = <List.ItemButton start={SearchIcon} text="Search" />
  return (
    <List>
      <List.Item>{row}</List.Item>
    </List>
  )
}

// ✓ pass an element, sized with an Icon
export function Example() {
  return (
    <List>
      <List.Item>
        <List.ItemButton start={<Icon icon={SearchIcon} size={1} />} text="Search" />
      </List.Item>
    </List>
  )
}
