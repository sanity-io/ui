import {CodeIcon} from '@sanity/icons/Code'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {Badge, Box, List, Text} from '@sanity/ui'

;<Box as="nav" aria-label="Main navigation" padding={3}>
  <List>
    <List.Item>
      <List.ItemButton
        as="a"
        href="/guides"
        current={activeSection === 'guides'}
        text="Guides"
        start={
          <Text size={1}>
            <DocumentTextIcon />
          </Text>
        }
        end={<Badge>{counts.guides}</Badge>}
      />
    </List.Item>
    <List.Item>
      <List.ItemButton
        as="a"
        href="/api"
        current={activeSection === 'api'}
        text="API References"
        start={
          <Text size={1}>
            <CodeIcon />
          </Text>
        }
        end={<Badge>{counts.api}</Badge>}
      />
    </List.Item>
  </List>
</Box>
