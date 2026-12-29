import {Button, Link} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Button inside a Link nests one interactive control inside another
export function Wrong() {
  return (
    <Link href="/docs">
      <Button level="tertiary" text="Read the docs" />
    </Link>
  )
}
// @audit-ignore-end

// ✓ the Link holds text only
export function Example() {
  return <Link href="/docs">Read the docs</Link>
}
