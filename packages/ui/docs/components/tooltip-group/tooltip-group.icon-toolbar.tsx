import { TooltipGroup, Tooltip, IconButton } from '@sanity/ui'
import { TrashIcon } from '@sanity/icons/Trash'
import { EditIcon } from '@sanity/icons/Edit'
import { CopyIcon } from '@sanity/icons/Copy'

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
