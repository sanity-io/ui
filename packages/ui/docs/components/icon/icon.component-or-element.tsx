import {CloseIcon} from '@sanity/icons/Close'
import {SearchIcon} from '@sanity/icons/Search'
import {HStack, Icon, Text} from '@sanity/ui'

// ✓ pass the component when the icon needs no props of its own. It is decorative here,
//   because the text beside it names the action.
// ✓ pass an element only when the icon needs props, such as an aria-label.
//   It stands alone here, so the label gives it an accessible name.
export function Example() {
  return (
    <HStack gap={4}>
      <HStack gap={2}>
        <Icon icon={SearchIcon} />
        <Text>Search</Text>
      </HStack>
      <Icon icon={<CloseIcon aria-label="Close dialog" />} />
    </HStack>
  )
}
