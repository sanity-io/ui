import { Box, Flex } from '@sanity/ui'

// ✓ Correct — undefined skips 360px, uses 'row' from 600px up
export function Correct1() {
  return (
    <Flex flexDirection={['column', undefined, 'row']} />
  )
}

// ✗ Wrong — flexBasis falls back to auto from 360px to 599px
export function Wrong() {
  return (
    <Box flexBasis={['100%', undefined, '260px']} />
  )
}

// ✓ Correct — every slot written
export function Correct2() {
  return (
    <Box flexBasis={['100%', '100%', '260px']} />
  )
}
