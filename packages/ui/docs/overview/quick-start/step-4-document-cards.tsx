// src/App.tsx — The document list
import {AddIcon} from '@sanity/icons/Add'
import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {MenuIcon} from '@sanity/icons/Menu'
import {PanelLeftIcon} from '@sanity/icons/PanelLeft'
import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Flex,
  HStack,
  Heading,
  IconButton,
  List,
  PressArea,
  SkipToContent,
  Text,
  Tooltip,
  VStack,
} from '@sanity/ui'
import {useState} from 'react'

const DOCUMENTS = [
  {title: 'Getting Started', status: 'Published', href: '/documents/getting-started'},
  {title: 'API Reference', status: 'Draft', href: '/documents/api-reference'},
  {title: 'Design Tokens', status: 'Published', href: '/documents/design-tokens'},
]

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
          <Box padding={3} paddingLeft={4} borderBottom>
            <Flex alignItems="center" justifyContent="space-between">
              <Heading as="h2" size={1}>
                Studio
              </Heading>

              <Tooltip content="Hide navigation">
                <IconButton
                  level="tertiary"
                  icon={PanelLeftIcon}
                  aria-label="Hide navigation"
                  onClick={() => setSidebarOpen(false)}
                />
              </Tooltip>
            </Flex>
          </Box>

          <Box padding={3}>
            <List>
              <List.Item>
                <List.ItemButton as="a" href="/documents" text="Documents" />
              </List.Item>

              <List.Item>
                <List.ItemButton as="a" href="/authors" text="Authors" />
              </List.Item>

              <List.Item>
                <List.ItemButton as="a" href="/settings" text="Settings" />
              </List.Item>
            </List>
          </Box>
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
          flexShrink={0}
          gap={2}
        >
          <HStack gap={3}>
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
          </HStack>

          <Flex display={['flex', 'none']} flexShrink={0}>
            <Tooltip content="Create new document">
              <IconButton aria-label="Create new document" icon={AddIcon} />
            </Tooltip>
          </Flex>

          <Flex display={['none', 'flex']} flexShrink={0}>
            <Button level="primary" text="Create new document" iconStart={AddIcon} />
          </Flex>
        </Flex>

        <Box padding={4} flexGrow={1} overflowY="auto">
          <Container>
            <VStack gap={3}>
              {DOCUMENTS.map((doc) => (
                <PressArea key={doc.title} as="a" href={doc.href}>
                  <Card>
                    <Flex
                      flexDirection={['column', 'row']}
                      alignItems={['flex-start', 'center']}
                      justifyContent="space-between"
                      gap={2}
                    >
                      <VStack gap={2}>
                        <Heading as="h2">{doc.title}</Heading>

                        <Text as="p" size={1} muted>
                          Last edited 2 hours ago
                        </Text>
                      </VStack>

                      <Badge
                        tone={doc.status === 'Published' ? 'positive' : 'caution'}
                        iconStart={doc.status === 'Published' ? CheckmarkIcon : WarningOutlineIcon}
                        text={doc.status}
                      />
                    </Flex>
                  </Card>
                </PressArea>
              ))}
            </VStack>
          </Container>
        </Box>
      </Flex>
    </Flex>
  )
}
