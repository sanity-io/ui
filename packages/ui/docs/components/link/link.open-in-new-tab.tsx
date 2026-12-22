import {Link} from '@sanity/ui'

// @audit-ignore-start
// ✗ a hand-set target="_blank" without rel="noopener noreferrer" lets the new page reach this one
export function Wrong() {
  return (
    <Link href="https://www.sanity.io" target="_blank">
      Sanity
    </Link>
  )
}
// @audit-ignore-end

// ✓ openInNewTab sets target and rel together
export function Example() {
  return (
    <Link href="https://www.sanity.io" openInNewTab>
      Sanity
    </Link>
  )
}
