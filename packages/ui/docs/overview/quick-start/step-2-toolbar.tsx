// src/App.tsx — The Content toolbar
import {AddIcon} from '@sanity/icons/Add'
import {MenuIcon} from '@sanity/icons/Menu'
import {Box, Button, Flex, Heading, IconButton, SkipToContent, Tooltip} from '@sanity/ui'
import {useState} from 'react'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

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
        <Flex
          as="header"
          paddingY={3}
          paddingX={4}
          borderBottom
          alignItems="center"
          justifyContent="space-between"
          gap={3}
        >
          <Flex alignItems="center" gap={3}>
            {!sidebarOpen && (
              <Tooltip content="Show navigation">
                <IconButton
                  level="tertiary"
                  icon={MenuIcon}
                  aria-label="Show navigation"
                  onClick={() => setSidebarOpen(true)}
                />
              </Tooltip>
            )}

            <Box>
              <Heading as="h1" truncate={1} trim>
                All documents
              </Heading>
            </Box>
          </Flex>

          <Flex display={['flex', 'none']} flexShrink={0}>
            <Tooltip content="Create new document">
              <IconButton aria-label="Create new document" icon={AddIcon} />
            </Tooltip>
          </Flex>

          <Flex display={['none', 'flex']} flexShrink={0}>
            <Button level="primary" text="Create new document" iconStart={AddIcon} />
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  )
}
