import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Popover, Text, TextInput, VStack} from '@sanity/ui'
import {type ToggleEvent, useRef, useState} from 'react'

// Focuses the first control inside the panel each time it opens. See popover.focus-first-control.tsx
// for why this uses the toggle event, not autoFocus or an effect.
function focusFirstControl(event: ToggleEvent<HTMLDivElement>) {
  if (event.newState !== 'open') return
  event.currentTarget.querySelector<HTMLElement>('input, button')?.focus()
}

// Close the popover from code once the form inside it is submitted.
// The ref on Popover.Content reaches the native popover element, so the browser's own
// showPopover(), hidePopover() and togglePopover() are available on it.
export function Example({name, onRename}: {name: string; onRename: (next: string) => void}) {
  const popoverRef = useRef<HTMLDivElement>(null)
  const [value, setValue] = useState(name)

  return (
    <Popover>
      <Popover.Trigger>
        <Button level="secondary" text="Rename" iconEnd={ChevronDownIcon} />
      </Popover.Trigger>
      <Popover.Content ref={popoverRef} onToggle={focusFirstControl}>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onRename(value)
            popoverRef.current?.hidePopover()
          }}
        >
          <VStack gap={2}>
            <Text as="label" size={1} htmlFor="rename">
              Name
            </Text>
            <TextInput
              id="rename"
              value={value}
              onChange={(e) => setValue(e.currentTarget.value)}
            />
            <Button level="primary" type="submit" text="Save name" />
          </VStack>
        </form>
      </Popover.Content>
    </Popover>
  )
}
