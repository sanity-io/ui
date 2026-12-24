import {Heading} from '@sanity/ui'

// @audit-ignore-start
// ✗ A section title set to h2 to look smaller, which breaks the outline
export function Wrong() {
  return (
    <Heading as="h2" size={0}>
      Notifications
    </Heading>
  )
}
// @audit-ignore-end

// ✓ The level follows the outline. `size` sets the look.
export function Correct() {
  return (
    <Heading as="h3" size={1}>
      Notifications
    </Heading>
  )
}
