import {Button, Link} from '@sanity/ui'

// ✗ a Link that runs an action has no real destination
export function Wrong({onDelete}: {onDelete: () => void}) {
  return (
    <Link href="#" onClick={onDelete}>
      Delete page
    </Link>
  )
}

// ✓ a Button runs the action
export function Example({onDelete}: {onDelete: () => void}) {
  return <Button text="Delete page" tone="critical" onClick={onDelete} />
}
