import {Menu} from '@sanity/ui'

// ✗ <Menu.Button><Button text="Publish" /></Menu.Button> nests an interactive element
//    inside the item, which is already the press target
// ✓ the item's own text and handler
export function Example({onPublish}: {onPublish: () => void}) {
  return <Menu.Button text="Publish" onClick={onPublish} />
}
