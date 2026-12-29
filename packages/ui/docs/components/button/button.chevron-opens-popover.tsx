import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Button text="Sort documents" /> with no cue that it opens a Popover
// @audit-ignore-end
// ✓ iconEnd with ChevronDownIcon
export function Example({onOpen}: {onOpen: () => void}) {
  return (
    <Button level="tertiary" text="Sort documents" iconEnd={ChevronDownIcon} onClick={onOpen} />
  )
}
