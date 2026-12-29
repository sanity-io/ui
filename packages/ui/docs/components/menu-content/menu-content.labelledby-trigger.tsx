import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Menu} from '@sanity/ui'
import {useRef} from 'react'

// @audit-ignore-start
// ✗ a Menu.Content with no name, which leaves the list unlabelled
// @audit-ignore-end
// ✓ aria-labelledby points at the trigger's own text, so the list takes its name from it
export function Example({onPublish, onSchedule}: {onPublish: () => void; onSchedule: () => void}) {
  const contentRef = useRef<HTMLDivElement>(null)

  // Menu does not close itself. Close it with hidePopover() after an item is chosen.
  function choose(action: () => void) {
    action()
    contentRef.current?.hidePopover()
  }

  return (
    <Menu>
      <Menu.Trigger>
        <Button level="tertiary" id="publish-trigger" text="Publish" iconEnd={ChevronDownIcon} />
      </Menu.Trigger>
      <Menu.Content ref={contentRef} aria-labelledby="publish-trigger">
        <Menu.Button text="Publish now" onClick={() => choose(onPublish)} />
        <Menu.Button text="Schedule" onClick={() => choose(onSchedule)} />
      </Menu.Content>
    </Menu>
  )
}
