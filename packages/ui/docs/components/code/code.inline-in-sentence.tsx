import {Code, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Code> block inside a sentence, which breaks the line
// @audit-ignore-end
// ✓ set inline, so the code sits in the sentence as a span
export function Example() {
  return (
    <Text as="p">
      Pass <Code inline>aria-label</Code> directly on the IconButton element.
    </Text>
  )
}
