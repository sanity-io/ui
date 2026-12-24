import {Heading} from '@sanity/ui'

// @audit-ignore-start
// ✗ No `as`, so the Heading renders an h2 whatever the page outline needs
export function Wrong() {
  // @ts-expect-error The type requires `as`, so this only compiles when it's missing
  return <Heading>Project settings</Heading>
}
// @audit-ignore-end

// ✓ `as` sets the level from the page outline
export function Correct() {
  return <Heading as="h1">Project settings</Heading>
}
