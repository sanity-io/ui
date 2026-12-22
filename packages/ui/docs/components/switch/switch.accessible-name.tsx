import {Switch} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Switch />. With no name, it is announced as an unlabeled switch
// @audit-ignore-end
// ✓ use aria-label when there is no visible text to link
export function Example() {
  return <Switch aria-label="Notifications" />
}
