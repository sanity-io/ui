import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Popover, Select, Text, Tooltip, VStack} from '@sanity/ui'
import type {ToggleEvent} from 'react'

// Popover does not move focus on its own, so focus the first control each time it opens.
function focusFirstControl(event: ToggleEvent<HTMLDivElement>) {
  if (event.newState !== 'open') return
  event.currentTarget.querySelector<HTMLElement>('select, input, button')?.focus()
}

// Clicking the trigger hides the tooltip and keeps it hidden until the pointer leaves, so
// the tooltip does not cover the Popover that the click opens. The tooltip adds a hint the
// button label lacks. The Popover holds the controls, so the two never repeat each other.
export function Example() {
  return (
    <Popover>
      <Popover.Trigger>
        <Tooltip content="Narrow the list by status">
          <Button level="tertiary" text="Filter results" iconEnd={ChevronDownIcon} />
        </Tooltip>
      </Popover.Trigger>
      <Popover.Content onToggle={focusFirstControl}>
        <VStack gap={2}>
          <Text as="label" size={1} htmlFor="tooltip-popover-status">
            Status
          </Text>
          <Select id="tooltip-popover-status">
            <option value="all">All</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </Select>
        </VStack>
      </Popover.Content>
    </Popover>
  )
}
