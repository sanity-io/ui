import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import {Button, Card, Flex, Icon, Text, TextInput} from '@sanity/ui'

// @audit-ignore-start
// ✗ Helper text carries an irreversible warning, where it is easy to miss
export function Wrong() {
  return (
    <Flex flexDirection="column" gap={2}>
      <Text as="label" htmlFor="slug">
        Document slug
      </Text>
      <TextInput id="slug" aria-describedby="slug-help" />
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
      <Text as="label" htmlFor="slug">
        Document slug
      </Text>
      <TextInput id="slug" />
      <Card tone="caution" density="compact">
        <Flex alignItems="center" gap={2}>
          <Icon icon={WarningOutlineIcon} tone="caution" />
          <Text size={1}>This slug can't be changed later.</Text>
        </Flex>
      </Card>
      <Button text="Save slug" level="primary" />
    </Flex>
  )
}
