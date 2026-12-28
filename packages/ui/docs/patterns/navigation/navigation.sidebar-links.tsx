import {CodeIcon} from '@sanity/icons/Code'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {Badge, Box, Icon, List} from '@sanity/ui'

export function Example({
  activeSection,
  counts,
}: {
  activeSection: 'guides' | 'api'
  counts: {guides: number; api: number}
}) {
  return (
    <Box as="nav" aria-label="Main navigation" padding={3}>
      <List>
        <List.Item>
          <List.ItemButton
            as="a"
            href="/guides"
            current={activeSection === 'guides'}
            text="Guides"
            start={<Icon icon={DocumentTextIcon} size={1} />}
            end={<Badge text={String(counts.guides)} />}
          />
        </List.Item>
        <List.Item>
          <List.ItemButton
            as="a"
            href="/api"
            current={activeSection === 'api'}
            text="API References"
            start={<Icon icon={CodeIcon} size={1} />}
            end={<Badge text={String(counts.api)} />}
          />
        </List.Item>
      </List>
    </Box>
  )
}
