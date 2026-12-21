import {TrashIcon} from '@sanity/icons/Trash'
import {Icon, Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Menu.Button role="button" /> overrides the menuitem role Menu sets
// @audit-ignore-end
// ✓ leave role alone. Menu.Button already renders role="menuitem"
export function Example({onDelete}: {onDelete: () => void}) {
  return (
    <Menu.Button
      text="Delete"
      tone="critical"
      start={<Icon icon={TrashIcon} size={1} />}
      onClick={onDelete}
    />
  )
}
