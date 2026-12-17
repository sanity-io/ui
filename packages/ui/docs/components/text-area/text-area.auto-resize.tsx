import {TextArea} from '@sanity/ui'

// ✓ autoResize grows the field with its content. Cap it with maxHeight, so a long
//   entry scrolls instead of pushing the page down
// ✗ rows on an autoResize field. It starts one line tall and rows is ignored in browsers that support field-sizing
export function Example() {
  return <TextArea aria-label="Comment" autoResize maxHeight="10rem" />
}
