import {HStack, Switch, Text} from '@sanity/ui'
import {useState} from 'react'

// A Switch commits on onChange. Control it from React state with checked and onChange.
// The id and htmlFor pair gives the Switch its name. Use aria-label instead
// when the text can't be shown.
export function Example() {
  const [enabled, setEnabled] = useState(false)

  return (
    <HStack gap={2}>
      <Switch
        id="notifications"
        checked={enabled}
        onChange={(event) => setEnabled(event.currentTarget.checked)}
      />
      <Text as="label" htmlFor="notifications">
        Enable notifications
      </Text>
    </HStack>
  )
}
