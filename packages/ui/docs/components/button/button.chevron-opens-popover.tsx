import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button} from '@sanity/ui'

// ✗ <Button text="Options" /> with no cue that it opens a Popover
// ✓ iconEnd with ChevronDownIcon
export function Example({onOpen}: {onOpen: () => void}) {
  return <Button text="Options" iconEnd={ChevronDownIcon} onClick={onOpen} />
}
