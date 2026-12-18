import {Text, TextInput, VStack} from '@sanity/ui'
import {useState} from 'react'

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
        onChange={(e) => setEmail(e.currentTarget.value)}
      />
    </VStack>
  )
}
