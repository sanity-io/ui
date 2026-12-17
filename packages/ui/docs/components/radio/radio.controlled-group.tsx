import {HStack, Radio, Text, VStack} from '@sanity/ui'
import {useState} from 'react'

const plans = [
  {id: 'free', label: 'Free'},
  {id: 'growth', label: 'Growth'},
  {id: 'enterprise', label: 'Enterprise'},
]

// One state value and one handler control the whole group. The shared name
// makes the radios mutually exclusive.
//
// Only the newly selected Radio fires onChange. The one that was checked
// before fires no "deselect" event, so derive deselection from the next
// selection in state. Each id and htmlFor pair gives its option its name.
export function Example() {
  const [selectedPlan, setSelectedPlan] = useState('free')

  return (
    <VStack gap={2}>
      {plans.map((plan) => (
        <HStack key={plan.id} gap={2}>
          <Radio
            id={`plan-${plan.id}`}
            name="plan"
            value={plan.id}
            checked={selectedPlan === plan.id}
            onChange={(event) => setSelectedPlan(event.currentTarget.value)}
          />
          <Text as="label" htmlFor={`plan-${plan.id}`}>
            {plan.label}
          </Text>
        </HStack>
      ))}
    </VStack>
  )
}
