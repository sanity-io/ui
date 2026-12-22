import {Checkbox, HStack, Text} from '@sanity/ui'
import {useState} from 'react'

export function Example() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <HStack gap={2}>
      <Checkbox
        id="newsletter"
        checked={subscribed}
        onChange={(e) => setSubscribed(e.currentTarget.checked)}
      />
      <Text as="label" htmlFor="newsletter">
        Subscribe to the newsletter
      </Text>
    </HStack>
  )
}
