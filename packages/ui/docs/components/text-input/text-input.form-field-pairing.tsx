import {Text, TextInput, VStack} from '@sanity/ui'
import {useState} from 'react'

// The canonical form-field pairing. A Text with as="label" links to the input
// through htmlFor, which must match the input's id.
export function Example() {
  const [email, setEmail] = useState('')

  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="email">
        Email address
      </Text>
      <TextInput
        id="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.currentTarget.value)}
      />
    </VStack>
  )
}
