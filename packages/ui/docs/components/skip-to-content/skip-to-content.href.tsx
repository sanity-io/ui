import {SkipToContent} from '@sanity/ui'

// @audit-ignore-start
export function Wrong() {
  // ✗ hash is not a prop. TS error.
  // @ts-expect-error hash is not a SkipToContent prop
  const link = <SkipToContent hash="#main" label="Skip to content" />
  return link
}
// @audit-ignore-end

// ✓ href points at the target id, with the leading #.
// @audit-ignore-start
// ✗ href="main" compiles, but links to a relative URL instead of the fragment on this page.
// @audit-ignore-end
export function Example() {
  return <SkipToContent href="#main" label="Skip to content" />
}
