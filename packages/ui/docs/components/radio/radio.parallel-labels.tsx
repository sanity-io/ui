import {HStack, Radio, Text, VStack} from '@sanity/ui'

const options = [
  {id: 'weekly', label: 'Send weekly'},
  {id: 'daily', label: 'Send daily'},
  {id: 'hourly', label: 'Send hourly'},
]

// @audit-ignore-start
// ✗ "Send weekly", "Daily digest", "Send hourly notifications". Three different patterns
// @audit-ignore-end
// ✓ every label in the group follows the same grammatical pattern
export function Example() {
  return (
    <VStack gap={2}>
      {options.map((option) => (
        <HStack key={option.id} gap={2}>
          <Radio id={`frequency-${option.id}`} name="frequency" value={option.id} />
          <Text as="label" htmlFor={`frequency-${option.id}`}>
            {option.label}
          </Text>
        </HStack>
      ))}
    </VStack>
  )
}
