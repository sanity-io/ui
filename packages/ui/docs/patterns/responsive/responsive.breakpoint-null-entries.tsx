import {Box, Flex} from '@sanity/ui'

// ✓ Correct — null skips 360px, uses 'row' from 600px up
export function Correct1() {
  return <Flex flexDirection={['column', null, 'row']} />
}

// @audit-ignore-start
// ✗ Wrong — flexBasis falls back to auto from 360px to 599px
export function Wrong() {
  return <Box flexBasis={['100%', null, '260px']} />
}
// @audit-ignore-end

// ✓ Correct — every prop written
export function Correct2() {
  return <Box flexBasis={['100%', '100%', '260px']} />
}
