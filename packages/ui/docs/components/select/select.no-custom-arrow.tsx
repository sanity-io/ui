import {Select} from '@sanity/ui'

// ✗ <Flex><Select /><ChevronDownIcon /></Flex>. Select already draws the picker icon
// ✓ render the Select on its own
export function Example() {
  return (
    <Select aria-label="Language">
      <option value="en">English</option>
      <option value="nb">Norwegian</option>
    </Select>
  )
}
