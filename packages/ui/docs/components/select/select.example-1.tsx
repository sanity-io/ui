import { Select } from '@sanity/ui'

<Select
  aria-label="Choose a region"
  value={region}
  onChange={(e) => setRegion(e.currentTarget.value)}
>
  <optgroup label="Europe">
    <option value="eu-west">Ireland</option>
    <option value="eu-central">Frankfurt</option>
  </optgroup>
  <option value="us-east">Virginia</option>
</Select>
