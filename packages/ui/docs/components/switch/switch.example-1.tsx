import { Switch } from '@sanity/ui'

export function NotificationsSwitch({ settings, save }) {
  return (
    <>
      <Switch
        id="notifications"
        checked={settings.notifications}
        onChange={(e) => save({ notifications: e.currentTarget.checked })}
      />
      <label htmlFor="notifications">Enable notifications</label>
    </>
  )
}
