import {Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Menu.Button><Button text="Publish" /></Menu.Button> nests an interactive element
// @audit-ignore-end
//    inside the item, which is already the press target
// ✓ the item's own text and handler
export function Example({onPublish}: {onPublish: () => void}) {
  return <Menu.Button text="Publish" onClick={onPublish} />
}
