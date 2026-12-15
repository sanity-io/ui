import {RocketIcon} from '@sanity/icons/Rocket'
import {Badge} from '@sanity/ui'

// ✗ text="a rocket emoji, then Launched" — no emoji in a Badge's text
// ✓ a symbol goes in iconStart
export function Example() {
  return <Badge tone="suggest" iconStart={RocketIcon} text="Launched" />
}
