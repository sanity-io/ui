import {Eyebrow} from '@sanity/ui'

// ✗ <Eyebrow>CASE STUDY</Eyebrow> with the text typed in capitals
// ✗ <Eyebrow style={{ textTransform: 'uppercase' }}>Case study</Eyebrow>
// ✓ pass the text as written; Eyebrow applies the uppercase treatment itself
export function Example() {
  return <Eyebrow>Case study</Eyebrow>
}
