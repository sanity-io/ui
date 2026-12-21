import {Select} from '@sanity/ui'
import {useState} from 'react'

export function Example() {
  const [region, setRegion] = useState('eu-west')

  return (
    <Select
      aria-label="Choose a region"
      value={region}
      onChange={(e) => setRegion(e.currentTarget.value)}
    >
      <optgroup label="Europe">
        <option value="eu-west">Ireland</option>
        <option value="eu-central">Frankfurt</option>
      </optgroup>
      <optgroup label="North America">
        <option value="us-east">Virginia</option>
      </optgroup>
    </Select>
  )
}
