import {Select, Text, VStack} from '@sanity/ui'
import {useState} from 'react'

export function Example() {
  const [region, setRegion] = useState('eu-west')

  return (
    <VStack gap={2}>
      <Text as="label" htmlFor="region">
        Region
      </Text>
      <Select id="region" value={region} onChange={(e) => setRegion(e.currentTarget.value)}>
        <optgroup label="Europe">
          <option value="eu-central">Frankfurt</option>
          <option value="eu-west">Ireland</option>
          <option value="eu-london">London</option>
        </optgroup>
        <optgroup label="North America">
          <option value="ca-central">Montreal</option>
          <option value="us-west">Oregon</option>
          <option value="us-east">Virginia</option>
        </optgroup>
      </Select>
    </VStack>
  )
}
