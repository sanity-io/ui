import {TrashIcon} from '@sanity/icons/Trash'
import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import {Badge, Button, List} from '@sanity/ui'

// @audit-ignore-start
// ✗ a Button in end sits inside the row's own button, so one control nests inside another
export function Wrong() {
  return (
    <List>
      <List.Item>
        <List.ItemButton
          text="Report"
          end={<Button level="tertiary" iconStart={TrashIcon} text="Delete" tone="critical" />}
        />
      </List.Item>
    </List>
  )
}
// @audit-ignore-end

// ✓ end holds a non-interactive badge
export function Example() {
  return (
    <List>
      <List.Item>
        <List.ItemButton
          text="Report"
          end={<Badge iconStart={WarningOutlineIcon} text="Draft" tone="caution" />}
        />
      </List.Item>
    </List>
  )
}
