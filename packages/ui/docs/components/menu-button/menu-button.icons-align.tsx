import {CopyIcon} from '@sanity/icons/Copy'
import {EditIcon} from '@sanity/icons/Edit'
import {Icon, Menu} from '@sanity/ui'

// ✗ an icon on some items only, so the labels do not line up
// ✓ every item in the group has an icon, so the labels align
export function Example() {
  return (
    <>
      <Menu.Button text="Edit" start={<Icon icon={EditIcon} size={1} />} />
      <Menu.Button text="Duplicate" start={<Icon icon={CopyIcon} size={1} />} />
    </>
  )
}
