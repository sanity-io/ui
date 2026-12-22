import {Select} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Flex><Select /><ChevronDownIcon /></Flex>. Select already draws the picker icon
// @audit-ignore-end
// ✓ render the Select on its own
export function Example() {
  return (
    <Select aria-label="Language">
      <option value="en">English</option>
      <option value="nb">Norwegian</option>
    </Select>
  )
}
