import {Flex} from '@sanity/ui'

// Vertical layout at narrow widths: a fixed outer height clips content.
// (App shells sized to the viewport that scroll inside main use height="100dvh" on the root — see layout guidelines.)

// @audit-ignore-start
// ✗ Outer height clips when regions stack and grow
export function Wrong() {
  return <Flex flexWrap="wrap" height="100dvh" />
}
// @audit-ignore-end

// ✓ minHeight lets the outer container grow when the page scrolls as a whole
export function Correct() {
  return <Flex flexWrap="wrap" minHeight="100dvh" />
}
