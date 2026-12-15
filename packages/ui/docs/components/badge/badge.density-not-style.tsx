import {Badge} from '@sanity/ui'

// ✗ <Badge style={{ fontSize: 12, padding: 4 }} text="Draft" />
// ✓ set the size with density
export function Example() {
  return <Badge density="compact" text="Draft" />
}
