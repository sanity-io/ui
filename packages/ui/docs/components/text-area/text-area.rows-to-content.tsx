import {TextArea} from '@sanity/ui'

// ✓ set rows to fit the text you expect. The default is 5
export function Example() {
  return <TextArea aria-label="Summary" rows={3} />
}
