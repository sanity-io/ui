import {SkipToContent} from '@sanity/ui'

// ✓ SkipToContent is the first child of body, and its target takes tabIndex={-1}.
// In an app shell it can instead be the first child of the root Flex, because it is absolutely
// positioned and takes no layout space.
// Without tabIndex={-1}, focus stays at the top of the page after the link is activated.
export function Example() {
  return (
    <>
      <SkipToContent href="#main" label="Skip to content" />
      <header>Site navigation</header>
      <main id="main" tabIndex={-1}>
        Page content
      </main>
    </>
  )
}
