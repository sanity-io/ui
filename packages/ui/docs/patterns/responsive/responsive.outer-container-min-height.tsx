import {Flex} from '@sanity/ui'

// Stacked layout at narrow widths: a fixed outer height clips content.
// (Viewport-locked app shells that scroll inside main use height="100dvh" on the root — see layout guidelines.)

// ✗ Outer height clips when regions stack and grow
export function Wrong() {
  return <Flex flexWrap="wrap" height="100dvh" />
}

// ✓ minHeight lets the outer container grow when the page scrolls as a whole
export function Correct() {
  return <Flex flexWrap="wrap" minHeight="100dvh" />
}
