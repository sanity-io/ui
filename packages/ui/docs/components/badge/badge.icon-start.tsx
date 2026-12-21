import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {Badge} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Badge><CheckmarkIcon /> Published</Badge>, which nests the icon in children
// @audit-ignore-end
// ✓ pass the icon to iconStart, which sizes and aligns it against the badge
export function Example() {
  return <Badge tone="positive" iconStart={CheckmarkIcon} text="Published" />
}
