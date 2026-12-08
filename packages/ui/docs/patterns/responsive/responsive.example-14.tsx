import { Box } from '@sanity/ui'

// Single value — applies at all breakpoints
export function Example1() {
  return (
    <Box padding={3} />
  )
}

// Array — different value per breakpoint
export function Example2() {
  return (
    <>
      <Box padding={[2, undefined, 3, 4]} />
      {/*         ^    ^          ^  ^
            base 360px      600px 900px   */}
    </>
  )
}
