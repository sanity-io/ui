import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {HStack, Icon, Text, TextInput, VStack} from '@sanity/ui'
import type {ChangeEventHandler} from 'react'

// @audit-ignore-start
// ✗ No accessible name, and the error is shown only by color
export function Wrong({
  value,
  onChange,
}: {
  value: string
  onChange: ChangeEventHandler<HTMLInputElement>
}) {
  return <TextInput hasError value={value} onChange={onChange} />
}
// @audit-ignore-end

// ✓ Labeled, and the error is described in linked text
export function Correct({
  value,
  onChange,
}: {
  value: string
  onChange: ChangeEventHandler<HTMLInputElement>
}) {
  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="email">
        Email address
      </Text>
      <TextInput
        id="email"
        hasError
        aria-describedby="email-error"
        value={value}
        onChange={onChange}
      />
      <HStack gap={1}>
        <Icon icon={ErrorOutlineIcon} size={1} tone="critical" />
        <Text id="email-error" size={1} tone="critical">
          Email address is missing an @ symbol. Use the format name@example.com.
        </Text>
      </HStack>
    </VStack>
  )
}
