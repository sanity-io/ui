import {Button, Card, Flex, Text} from '@sanity/ui'

// ✗ Helper text carries an irreversible warning, where it is easy to miss
export function Wrong() {
  return (
    <Flex direction="column" gap={2}>
      <Text as="label" htmlFor="slug">
        Document slug
      </Text>
      <Text id="slug-help" size={1} muted>
        Choose carefully. This can't be changed later.
      </Text>
      <Button text="Save" tone="positive" />
    </Flex>
  )
}

// ✓ A caution beside the action, where the user decides
export function Correct() {
  return (
    <Flex direction="column" gap={2}>
      <Card tone="caution" padding={3}>
        <Text size={1}>This slug can't be changed later.</Text>
      </Card>
      <Button text="Save slug" tone="positive" />
    </Flex>
  )
}
