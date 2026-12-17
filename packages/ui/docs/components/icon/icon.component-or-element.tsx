import {CloseIcon} from '@sanity/icons/Close'
import {SearchIcon} from '@sanity/icons/Search'
import {Flex, Icon} from '@sanity/ui'

// ✓ pass the component when the icon needs no props of its own
// ✓ pass an element only when the icon needs props, such as an aria-label
export function Example() {
  return (
    <Flex alignItems="center" gap={2}>
      <Icon icon={SearchIcon} />
      <Icon icon={<CloseIcon aria-label="Close dialog" />} />
    </Flex>
  )
}
