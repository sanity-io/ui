import {Eyebrow} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Eyebrow>CASE STUDY</Eyebrow> with the text typed in capitals
// @audit-ignore-end
// @audit-ignore-start
// ✗ <Eyebrow style={{ textTransform: 'uppercase' }}>Case study</Eyebrow>
// @audit-ignore-end
// ✓ pass the text as written; Eyebrow applies the uppercase treatment itself
export function Example() {
  return <Eyebrow>Case study</Eyebrow>
}
