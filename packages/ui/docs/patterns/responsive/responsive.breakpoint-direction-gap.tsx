import {Box, Flex} from '@sanity/ui'

export function Example() {
  return (
    <Flex flexDirection={['column', undefined, 'row']} gap={[2, undefined, 4]}>
      <Box flexBasis={['100%', '100%', '260px']} flexShrink={0}>
        Sidebar
      </Box>
      <Box flexGrow={1} minWidth="0">
        Content
      </Box>
    </Flex>
  )
}
