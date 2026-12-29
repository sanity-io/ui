// src/App.tsx — The shell
import {Box, Flex, Heading, SkipToContent} from '@sanity/ui'
import {useState} from 'react'

export default function App() {
  const [sidebarOpen] = useState(true)

  return (
    <Flex width="100%" height="100dvh" flexDirection={['column', 'column', 'column', 'row']}>
      <SkipToContent href="#main-content" label="Skip to main content" />

      {sidebarOpen && (
        <Box
          as="nav"
          aria-label="Main navigation"
          borderRight={[false, false, false, true]}
          borderBottom={[true, true, true, false]}
          flexBasis={['auto', 'auto', 'auto', '260px']}
          flexShrink={0}
        >
          <Flex paddingY={3} paddingX={4}>
            <Heading as="h2" size={1}>
              Studio
            </Heading>
          </Flex>
        </Box>
      )}

      <Flex
        as="main"
        id="main-content"
        tabIndex={-1}
        flexDirection="column"
        flexBasis={['100%', '100%', '100%', '0']}
        flexGrow={1}
        overflow="hidden"
      >
        <Flex as="header" paddingY={3} paddingX={4} borderBottom>
          <Heading as="h1">All documents</Heading>
        </Flex>
      </Flex>
    </Flex>
  )
}
