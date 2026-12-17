import {Select} from '@sanity/ui'
import {useState} from 'react'

// Select forwards the native select events. Drive it from React state with
// value and onChange, and read the new value from event.currentTarget.value.
// To pre-select an option and leave the field uncontrolled, use defaultValue
// instead (see select.default-option.tsx).
export function Example() {
  const [region, setRegion] = useState('eu-west')

  return (
    <Select
      aria-label="Region"
      value={region}
      onChange={(event) => setRegion(event.currentTarget.value)}
    >
      <optgroup label="Europe">
        <option value="eu-west">Ireland</option>
        <option value="eu-central">Frankfurt</option>
      </optgroup>
      <optgroup label="North America">
        <option value="us-east">Virginia</option>
        <option value="us-west">Oregon</option>
      </optgroup>
    </Select>
  )
}
