import {Button, Link} from '@sanity/ui'

// ✗ a Button inside a Link nests one interactive control inside another
export function Wrong() {
  return (
    <Link href="/docs">
      <Button text="Read the docs" />
    </Link>
  )
}

// ✓ the Link holds text only
export function Example() {
  return <Link href="/docs">Read the docs</Link>
}
