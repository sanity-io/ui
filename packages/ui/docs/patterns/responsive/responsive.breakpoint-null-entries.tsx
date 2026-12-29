import {Box, Flex} from '@sanity/ui'

// ✓ null skips 360px, so 'column' carries through until 'row' applies from 600px
export function KeywordProp() {
  return <Flex flexDirection={['column', null, 'row']} />
}

// ✓ null works on CSS values too. flexBasis stays '100%' from 360px to 599px
export function CssValueProp() {
  return <Box flexBasis={['100%', null, '260px']} />
}
