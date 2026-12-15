import {Box} from '@sanity/ui'

// ✗ <Box marginTop={3}> spacing inside the element's own box
// ✓ padding keeps the spacing inside the element
export function Example() {
  return <Box padding={3}>{/* content */}</Box>
}
