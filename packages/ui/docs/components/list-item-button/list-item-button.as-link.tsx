import {List} from '@sanity/ui'

export function Example() {
  return (
    <List>
      <List.Item>
        <List.ItemButton as="a" href="/guides" current text="Guides" />
      </List.Item>
    </List>
  )
}
