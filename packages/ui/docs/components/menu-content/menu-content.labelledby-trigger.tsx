import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Menu} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Menu.Content with no name, which leaves the list unlabelled
// @audit-ignore-end
// ✓ aria-labelledby points at the trigger's own text, so the list takes its name from it
export function Example({onPublish, onSchedule}: {onPublish: () => void; onSchedule: () => void}) {
  return (
    <Menu>
      <Menu.Trigger>
        <Button level="tertiary" id="publish-trigger" text="Publish" iconEnd={ChevronDownIcon} />
      </Menu.Trigger>
      <Menu.Content aria-labelledby="publish-trigger">
        <Menu.Button text="Publish now" onClick={onPublish} />
        <Menu.Button text="Schedule" onClick={onSchedule} />
      </Menu.Content>
    </Menu>
  )
}
