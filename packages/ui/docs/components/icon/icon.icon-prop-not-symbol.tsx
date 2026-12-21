import {SearchIcon} from '@sanity/icons/Search'
import {Icon} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Icon symbol={SearchIcon} /> — the prop was renamed to icon in v5
// @audit-ignore-end
// @audit-ignore-start
// ✗ <Icon as={SearchIcon} /> — as changes the rendered element, not the icon
// @audit-ignore-end
// ✓ pass the component to icon
export function Example() {
  return <Icon icon={SearchIcon} />
}
