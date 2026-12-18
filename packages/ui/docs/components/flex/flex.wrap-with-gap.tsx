import {Badge, Flex} from '@sanity/ui'

const tags = ['Design', 'Accessibility', 'Tokens', 'Components']

// ✗ <Badge style={{ margin: 4 }} /> on each child
// ✓ gap on the Flex, alongside flexWrap
export function Example() {
  return (
    <Flex flexWrap="wrap" gap={2}>
      {tags.map((tag) => (
        <Badge key={tag} text={tag} />
      ))}
    </Flex>
  )
}
