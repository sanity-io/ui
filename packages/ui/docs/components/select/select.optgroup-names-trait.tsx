import {Select} from '@sanity/ui'

// @audit-ignore-start
// ✗ <optgroup label="Pick a European region">, a verb, not what the options share
// @audit-ignore-end
// ✓ label each group with the trait its options share
export function Example() {
  return (
    <Select aria-label="Region">
      <optgroup label="Europe">
        <option value="eu-west">Ireland</option>
        <option value="eu-central">Frankfurt</option>
      </optgroup>
      <optgroup label="Asia Pacific">
        <option value="ap-southeast">Singapore</option>
        <option value="ap-northeast">Tokyo</option>
      </optgroup>
    </Select>
  )
}
