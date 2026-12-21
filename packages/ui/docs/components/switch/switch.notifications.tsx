import {Switch} from '@sanity/ui'

export function Example({
  settings,
  save,
}: {
  settings: {notifications: boolean}
  save: (next: {notifications: boolean}) => void
}) {
  return (
    <>
      <Switch
        id="notifications"
        checked={settings.notifications}
        onChange={(e) => save({notifications: e.currentTarget.checked})}
      />
      <label htmlFor="notifications">Enable notifications</label>
    </>
  )
}
