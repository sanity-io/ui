import {SearchIcon} from '@sanity/icons/Search'
import {Badge, Icon, List} from '@sanity/ui'

// ✓ start holds the icon, the text block holds text and subtext, and end holds a non-interactive badge
export function Example() {
  return (
    <List>
      <List.Item>
        <List.ItemButton
          start={<Icon icon={SearchIcon} size={1} />}
          text="Search results"
          subtext="12 documents"
          end={<Badge text="New" />}
        />
      </List.Item>
    </List>
  )
}
