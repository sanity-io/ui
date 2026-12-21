import {Flex, Text, VisuallyHidden} from '@sanity/ui'

// ✓ the count changes with the data, so the extra words sit in VisuallyHidden
// @audit-ignore-start
// ✗ aria-label="3 unread messages" is a fixed string and goes stale when the count changes
// @audit-ignore-end
export function Example({count}: {count: number}) {
  return (
    <Flex alignItems="center" gap={2}>
      <Text>Inbox</Text>
      <Text size={1}>
        {count}
        <VisuallyHidden> unread messages</VisuallyHidden>
      </Text>
    </Flex>
  )
}
