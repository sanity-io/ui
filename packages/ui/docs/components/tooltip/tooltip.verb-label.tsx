import {EditIcon} from '@sanity/icons/Edit'
import {IconButton, Tooltip} from '@sanity/ui'

// ✗ "Profile editor" names the thing, not the action
// ✓ "Edit profile" starts with a verb and says what the button does
export function Example() {
  return (
    <Tooltip content="Edit profile">
      <IconButton icon={EditIcon} aria-label="Edit profile" />
    </Tooltip>
  )
}
