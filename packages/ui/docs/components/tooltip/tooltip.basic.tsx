import {IconButton, Tooltip} from '@sanity/ui'
import {EditIcon} from '@sanity/icons/Edit'

// The most common use: an icon-only button with a Tooltip. The content prop holds the label,
// and the IconButton's aria-label names the action for screen readers.
export function Example() {
  return (
    <Tooltip content="Edit">
      <IconButton icon={EditIcon} aria-label="Edit" />
    </Tooltip>
  )
}
