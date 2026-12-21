import {Box} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Box marginTop={3}> spacing inside the element's own box
// @audit-ignore-end
// ✓ padding keeps the spacing inside the element
export function Example() {
  return <Box padding={3}>{/* content */}</Box>
}
