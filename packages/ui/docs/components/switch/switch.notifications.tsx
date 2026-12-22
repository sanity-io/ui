import {HStack, Switch, Text} from '@sanity/ui'

export function Example({
  settings,
  save,
}: {
  settings: {notifications: boolean}
  save: (next: {notifications: boolean}) => void
}) {
  return (
    <HStack gap={2}>
      <Switch
        id="notifications"
        checked={settings.notifications}
        onChange={(e) => save({notifications: e.currentTarget.checked})}
      />
      <Text as="label" htmlFor="notifications">
        Notifications
      </Text>
    </HStack>
  )
}
