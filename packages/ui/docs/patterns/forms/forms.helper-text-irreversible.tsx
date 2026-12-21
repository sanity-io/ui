import {Button, Card, Flex, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ Helper text carries an irreversible warning, where it is easy to miss
export function Wrong() {
  return (
    <Flex flexDirection="column" gap={2}>
      <Text as="label" htmlFor="slug">
        Document slug
      </Text>
      <Text id="slug-help" size={1} muted>
        Choose carefully. This can't be changed later.
      </Text>
      <Button text="Save" />
    </Flex>
  )
}
// @audit-ignore-end

// ✓ A caution beside the action, where the user decides
export function Correct() {
  return (
    <Flex flexDirection="column" gap={2}>
      <Card tone="caution" density="compact">
        <Text size={1}>This slug can't be changed later.</Text>
      </Card>
      <Button text="Save slug" level="primary" />
    </Flex>
  )
}
