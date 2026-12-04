import { Flex } from '@sanity/ui'

// ✗ Sidebar stacks above content but container clips at 100vh
export function Wrong() {
  return (
    <Flex flexWrap="wrap" height="100vh" />
  )
}

// ✓ Container grows to fit stacked content at narrow widths
export function Correct() {
  return (
    <Flex flexWrap="wrap" minHeight="100vh" />
  )
}
