import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Popover, Text} from '@sanity/ui'
import type {ToggleEvent} from 'react'

// @audit-ignore-start
// ✗ mirroring the open state in React state, which Popover does not support
// @audit-ignore-end
// ✓ onToggle on Popover.Content reports each open and close, with event.newState
export function Example({track}: {track: (name: string) => void}) {
  function handleToggle(event: ToggleEvent<HTMLDivElement>) {
    track(event.newState === 'open' ? 'filter_opened' : 'filter_closed')
  }

  return (
    <Popover>
      <Popover.Trigger>
        <Button text="Filter results" iconEnd={ChevronDownIcon} />
      </Popover.Trigger>
      <Popover.Content onToggle={handleToggle}>
        <Text size={1}>Filter by status, author and date.</Text>
      </Popover.Content>
    </Popover>
  )
}
