import {Text, TextInput, VStack} from '@sanity/ui'

;<VStack gap={2}>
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
