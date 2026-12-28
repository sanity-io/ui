import {Code} from '@sanity/ui'
import {registerLanguage} from 'react-refractor'
import tsx from 'refractor/tsx'

// Register each language once, at the root of the app. Sanity UI registers none,
// and an unregistered language renders as plain, unhighlighted code.
registerLanguage(tsx)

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
