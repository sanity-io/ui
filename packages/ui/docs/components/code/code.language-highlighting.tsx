import {Code} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Code>const total = items.length</Code> with no language, so no syntax highlighting
// @audit-ignore-end
// ✓ set language to the code's type, so the block is highlighted
export function Example() {
  return (
    <Code language="tsx">{`export function Total({ items }) {
  return <Text>{items.length}</Text>
}`}</Code>
  )
}
