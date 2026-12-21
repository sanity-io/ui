import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Tabs} from '@sanity/ui'

// ✓ tone and icon together show that the tab has failed
export function Example() {
  return <Tabs.Tab label="Failed" value="failed" tone="critical" icon={ErrorOutlineIcon} />
}
