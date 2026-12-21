import {Code} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Box style={{ fontFamily: 'monospace' }}>npm install</Box>
// @audit-ignore-end
// ✓ use Code, which applies the monospace stack and token colors
export function Example() {
  return <Code>npm install</Code>
}
