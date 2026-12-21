import {CropIcon} from '@sanity/icons/Crop'
import {Icon} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Box style={{ fontSize: 29 }}><CropIcon /></Box>
// @audit-ignore-end
// ✓ set the size with the size prop on Icon
export function Example() {
  return <Icon icon={CropIcon} size={3} />
}
