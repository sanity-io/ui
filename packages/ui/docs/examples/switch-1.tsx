import { Switch } from '@sanity/ui'

<Switch
  id="notifications"
  checked={settings.notifications}
  onChange={(e) => save({ notifications: e.currentTarget.checked })}
/>
<label htmlFor="notifications">Enable notifications</label>
