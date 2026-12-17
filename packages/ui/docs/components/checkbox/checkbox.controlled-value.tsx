import {Checkbox, HStack, Text} from '@sanity/ui'
import {useState} from 'react'

// Control the Checkbox from React state with checked and onChange.
// The id and htmlFor pair gives the Checkbox its name. Use aria-label instead
// when the text can't be shown.
//
// indeterminate does not fire onChange. For a mixed group state, set it from
// the same state that drives checked (see checkbox.row-selection.tsx).
export function Example() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <HStack gap={2}>
      <Checkbox
        id="newsletter"
        checked={subscribed}
        onChange={(event) => setSubscribed(event.currentTarget.checked)}
      />
      <Text as="label" htmlFor="newsletter">
        Subscribe to the newsletter
      </Text>
    </HStack>
  )
}
