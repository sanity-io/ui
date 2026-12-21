import {Select} from '@sanity/ui'

// ✓ when a clear default exists, pre-select it. defaultValue leaves the field uncontrolled
export function Example() {
  return (
    <Select aria-label="Visibility" defaultValue="team">
      <option value="private">Only me</option>
      <option value="team">My team</option>
      <option value="org">Everyone in the organization</option>
    </Select>
  )
}
