import {Box, Flex, Radio, Text, VStack} from '@sanity/ui'
import {useState} from 'react'

const plans = [
  {id: 'free', label: 'Free'},
  {id: 'growth', label: 'Growth'},
  {id: 'enterprise', label: 'Enterprise'},
]

export function Example() {
  const [selectedPlan, setSelectedPlan] = useState('free')

  return (
    <fieldset>
      <Text as="legend" weight="medium">
        Plan
      </Text>
      <Box marginTop={3}>
        <VStack gap={2}>
          {plans.map((plan) => (
            <Flex key={plan.id} alignItems="center" gap={2}>
              <Radio
                id={`plan-${plan.id}`}
                name="plan"
                value={plan.id}
                checked={selectedPlan === plan.id}
                onChange={(e) => setSelectedPlan(e.currentTarget.value)}
              />
              <Text as="label" htmlFor={`plan-${plan.id}`}>
                {plan.label}
              </Text>
            </Flex>
          ))}
        </VStack>
      </Box>
    </fieldset>
  )
}
