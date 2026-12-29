import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Popover, Select, Text, VStack} from '@sanity/ui'
import type {ToggleEvent} from 'react'

// @audit-ignore-start
// ✗ mirroring the open state in React state, which Popover does not support
// @audit-ignore-end
// ✓ onToggle on Popover.Content reports each open and close, with event.newState
export function Example({track}: {track: (name: string) => void}) {
  function handleToggle(event: ToggleEvent<HTMLDivElement>) {
    track(event.newState === 'open' ? 'filter_opened' : 'filter_closed')
    // Popover does not move focus on its own, so focus the first control on open.
    if (event.newState !== 'open') return
    event.currentTarget.querySelector<HTMLElement>('select, input, button')?.focus()
  }

  return (
    <Popover>
      <Popover.Trigger>
        <Button level="tertiary" text="Filter results" iconEnd={ChevronDownIcon} />
      </Popover.Trigger>
      <Popover.Content onToggle={handleToggle}>
        <VStack gap={2}>
          <Text as="label" size={1} htmlFor="on-toggle-status">
            Status
          </Text>
          <Select id="on-toggle-status">
            <option value="all">All</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </Select>
        </VStack>
      </Popover.Content>
    </Popover>
  )
}
