import {SkipToContent} from '@sanity/ui'

export function Wrong() {
  // ✗ hash is not a prop. TS error.
  // @ts-expect-error hash is not a SkipToContent prop
  const link = <SkipToContent hash="#main" label="Skip to content" />
  return link
}

// ✓ href points at the target id, with the leading #.
// ✗ href="main" compiles, but links to a relative URL instead of the fragment on this page.
export function Example() {
  return <SkipToContent href="#main" label="Skip to content" />
}
