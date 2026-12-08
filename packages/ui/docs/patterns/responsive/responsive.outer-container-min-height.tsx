import {Flex} from '@sanity/ui'

// ✗ Sidebar stacks above content but container clips at 100dvh
export function Wrong() {
  return <Flex flexWrap="wrap" height="100dvh" />
}

// ✓ Container grows to fit stacked content at narrow widths
export function Correct() {
  return <Flex flexWrap="wrap" minHeight="100dvh" />
}
