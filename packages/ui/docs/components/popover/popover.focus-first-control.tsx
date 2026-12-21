import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Checkbox, Flex, Popover, Select, Text, VStack} from '@sanity/ui'
import type {ToggleEvent} from 'react'

// Focuses the first control inside the panel each time it opens. Popover does not move
// focus on its own, so this keeps keyboard and screen reader users from being left on
// the trigger. Popover mounts its content on the first open and keeps it mounted, so an
// effect in the content would run only once. The toggle event fires on every open.
function focusFirstControl(event: ToggleEvent<HTMLDivElement>) {
  if (event.newState !== 'open') return
  event.currentTarget.querySelector<HTMLElement>('select, input, button')?.focus()
}

// A filter panel. Opening it moves focus to the first filter.
export function Example() {
  return (
    <Popover>
      <Popover.Trigger>
        <Button text="Filters" level="secondary" iconEnd={ChevronDownIcon} />
      </Popover.Trigger>
      <Popover.Content onToggle={focusFirstControl}>
        <VStack gap={3}>
          <VStack gap={1}>
            <Text as="label" size={1} htmlFor="filter-status">
              Status
            </Text>
            <Select id="filter-status">
              <option value="all">All</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </Select>
          </VStack>
          <Flex alignItems="center" gap={2}>
            <Checkbox id="only-mine" />
            <Text as="label" size={1} htmlFor="only-mine">
              Only my documents
            </Text>
          </Flex>
        </VStack>
      </Popover.Content>
    </Popover>
  )
}
