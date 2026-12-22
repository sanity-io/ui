import {Badge} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Badge style={{ fontSize: 12, padding: 4 }} text="Draft" />
// @audit-ignore-end
// ✓ set the size with density
export function Example() {
  return <Badge density="compact" text="Draft" />
}
