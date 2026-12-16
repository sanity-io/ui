import {Flex, Radio, Text, VStack} from '@sanity/ui'

;<VStack gap={2}>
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
