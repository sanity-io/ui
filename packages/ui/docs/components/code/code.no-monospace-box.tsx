import {Code} from '@sanity/ui'

// ✗ <Box style={{ fontFamily: 'monospace' }}>npm install</Box>
// ✓ use Code, which applies the monospace stack and token colors
export function Example() {
  return <Code>npm install</Code>
}
