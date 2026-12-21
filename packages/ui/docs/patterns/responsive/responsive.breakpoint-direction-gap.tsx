import {Box, Flex} from '@sanity/ui'

export function Example() {
  return (
    <Flex flexDirection={['column', null, 'row']} flexWrap="wrap" gap={[2, null, 4]}>
      <Box flexBasis={['100%', '100%', '260px']} flexShrink={0}>
        Sidebar
      </Box>
      <Box flexGrow={1} minWidth="0">
        Content
      </Box>
    </Flex>
  )
}
