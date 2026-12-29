import {TrashIcon} from '@sanity/icons/Trash'
import {Button, Link} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Link that runs an action has no real destination
export function Wrong({onDelete}: {onDelete: () => void}) {
  return (
    <Link href="#" onClick={onDelete}>
      Delete page
    </Link>
  )
}
// @audit-ignore-end

// ✓ a Button runs the action
export function Example({onDelete}: {onDelete: () => void}) {
  return (
    <Button
      level="primary"
      text="Delete page"
      tone="critical"
      iconStart={TrashIcon}
      onClick={onDelete}
    />
  )
}
