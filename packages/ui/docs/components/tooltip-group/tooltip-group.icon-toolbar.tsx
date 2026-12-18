import {CopyIcon} from '@sanity/icons/Copy'
import {EditIcon} from '@sanity/icons/Edit'
import {TrashIcon} from '@sanity/icons/Trash'
import {TooltipGroup, Tooltip, IconButton} from '@sanity/ui'

export function Example() {
  return (
    <TooltipGroup>
      <Tooltip content="Delete">
        <IconButton icon={TrashIcon} aria-label="Delete" level="tertiary" />
      </Tooltip>
      <Tooltip content="Edit">
        <IconButton icon={EditIcon} aria-label="Edit" level="tertiary" />
      </Tooltip>
      <Tooltip content="Duplicate">
        <IconButton icon={CopyIcon} aria-label="Duplicate" level="tertiary" />
      </Tooltip>
    </TooltipGroup>
  )
}
