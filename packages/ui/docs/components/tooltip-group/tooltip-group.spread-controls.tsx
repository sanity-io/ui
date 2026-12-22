import {CloseIcon} from '@sanity/icons/Close'
import {EditIcon} from '@sanity/icons/Edit'
import {TrashIcon} from '@sanity/icons/Trash'
import {IconButton, Tooltip, TooltipGroup} from '@sanity/ui'

// @audit-ignore-start
// ✗ one group around controls spread across the page. A group is for a row the
// user scans across, not for controls in separate parts of the page.
export function Wrong() {
  return (
    <>
      <header>
        <TooltipGroup>
          <Tooltip content="Close">
            <IconButton icon={CloseIcon} aria-label="Close" level="tertiary" />
          </Tooltip>
          <Tooltip content="Edit">
            <IconButton icon={EditIcon} aria-label="Edit" level="tertiary" />
          </Tooltip>
        </TooltipGroup>
      </header>
      <footer>
        <TooltipGroup>
          <Tooltip content="Delete">
            <IconButton icon={TrashIcon} aria-label="Delete" level="tertiary" />
          </Tooltip>
        </TooltipGroup>
      </footer>
    </>
  )
}
// @audit-ignore-end

// ✓ a group for each row, with the rows apart. The footer's single action
// has no group, because one tooltip needs no group.
export function Example() {
  return (
    <>
      <header>
        <TooltipGroup>
          <Tooltip content="Close">
            <IconButton icon={CloseIcon} aria-label="Close" level="tertiary" />
          </Tooltip>
          <Tooltip content="Edit">
            <IconButton icon={EditIcon} aria-label="Edit" level="tertiary" />
          </Tooltip>
        </TooltipGroup>
      </header>
      <footer>
        <Tooltip content="Delete">
          <IconButton icon={TrashIcon} aria-label="Delete" level="tertiary" />
        </Tooltip>
      </footer>
    </>
  )
}
