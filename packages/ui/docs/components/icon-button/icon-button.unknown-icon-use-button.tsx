import {AddIcon} from '@sanity/icons/Add'
import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ <IconButton icon={AddIcon} aria-label="Add translation" />, where people may not know the icon
// @audit-ignore-end
// ✓ Button with iconStart and a visible label
export function Example({onAdd}: {onAdd: () => void}) {
  return <Button level="primary" iconStart={AddIcon} text="Add translation" onClick={onAdd} />
}
