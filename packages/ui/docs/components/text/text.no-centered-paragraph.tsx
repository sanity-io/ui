import {Text} from '@sanity/ui'

// ✗ <Text align="center"> on a multi-line paragraph
// ✓ the default start alignment keeps the paragraph readable
export function Example() {
  return (
    <Text>
      Body copy that runs to three or more lines stays start-aligned, so the eye keeps a consistent
      return edge from one line to the next.
    </Text>
  )
}
