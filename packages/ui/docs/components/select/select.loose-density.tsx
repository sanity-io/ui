import {Select, Text, TextInput, VStack} from '@sanity/ui'

// ✓ density="loose" in a form with wide spacing, on every field in the form
export function Example() {
  return (
    <VStack gap={4}>
      <VStack gap={2}>
        <Text as="label" htmlFor="project-name">
          Project name
        </Text>
        <TextInput id="project-name" density="loose" />
      </VStack>
      <VStack gap={2}>
        <Text as="label" htmlFor="project-region">
          Region
        </Text>
        <Select id="project-region" density="loose">
          <option value="eu-west">Ireland</option>
          <option value="eu-central">Frankfurt</option>
          <option value="uk">London</option>
          <option value="us-east">Virginia</option>
          <option value="us-west">Oregon</option>
        </Select>
      </VStack>
    </VStack>
  )
}
