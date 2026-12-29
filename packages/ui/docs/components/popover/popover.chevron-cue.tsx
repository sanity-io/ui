import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Popover, Select, Text, VStack} from '@sanity/ui'
import type {ToggleEvent} from 'react'

// @audit-ignore-start
// ✗ <Button text="Filter results" /> gives no sign that it opens a Popover
// @audit-ignore-end
// ✓ an end-aligned ChevronDownIcon shows the trigger opens a panel

// Popover does not move focus on its own, so focus the first control each time it opens.
function focusFirstControl(event: ToggleEvent<HTMLDivElement>) {
  if (event.newState !== 'open') return
  event.currentTarget.querySelector<HTMLElement>('select, input, button')?.focus()
}

export function Example() {
  return (
    <Popover>
      <Popover.Trigger>
        <Button level="tertiary" text="Filter results" iconEnd={ChevronDownIcon} />
      </Popover.Trigger>
      <Popover.Content onToggle={focusFirstControl}>
        <VStack gap={2}>
          <Text as="label" size={1} htmlFor="chevron-cue-status">
            Status
          </Text>
          <Select id="chevron-cue-status">
            <option value="all">All</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </Select>
        </VStack>
      </Popover.Content>
    </Popover>
  )
}
