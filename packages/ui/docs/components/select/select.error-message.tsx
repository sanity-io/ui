import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Flex, Icon, Select, Text, VStack} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Select hasError />, which colors the field but never says what is wrong
// @audit-ignore-end
// ✓ describe the problem in text and link it with aria-describedby
export function Example() {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="category">
        Category
      </Text>
      <Select id="category" hasError aria-describedby="category-error" defaultValue="">
        <option value="" disabled>
          Choose a category
        </option>
        <option value="guide">Guide</option>
        <option value="news">News</option>
        <option value="release-notes">Release notes</option>
        <option value="tutorial">Tutorial</option>
        <option value="update">Update</option>
      </Select>
      <Flex alignItems="center" gap={2}>
        <Icon icon={ErrorOutlineIcon} tone="critical" />
        <Text id="category-error" size={1} tone="critical">
          Choose a category before you publish.
        </Text>
      </Flex>
    </VStack>
  )
}
