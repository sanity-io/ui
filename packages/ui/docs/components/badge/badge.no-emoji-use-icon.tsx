import {RocketIcon} from '@sanity/icons/Rocket'
import {Badge} from '@sanity/ui'

// @audit-ignore-start
// ✗ text="a rocket emoji, then Launched" — no emoji in a Badge's text
// @audit-ignore-end
// ✓ a symbol goes in iconStart
export function Example() {
  return <Badge tone="suggest" iconStart={RocketIcon} text="Launched" />
}
