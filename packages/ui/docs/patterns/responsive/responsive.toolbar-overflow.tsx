import {EditIcon} from '@sanity/icons/Edit'
import {FilterIcon} from '@sanity/icons/Filter'
import {TrashIcon} from '@sanity/icons/Trash'
import {Button, Flex, IconButton, Popover} from '@sanity/ui'

// @audit-ignore-start
// ✗ Five labeled buttons overflow at 375px, even with flexWrap
export function Wrong() {
  return (
    <Flex flexWrap="wrap" gap={2}>
      <Button text="Edit" />
      <Button text="Duplicate" />
      <Button text="Filter" />
      <Button text="Sort" />
      <Button text="Delete" tone="critical" />
    </Flex>
  )
}
// @audit-ignore-end

// ✓ On mobile, primary actions are icon-only with an aria-label, and secondary actions sit in a Popover
export function Correct({isDesktop}: {isDesktop: boolean}) {
  return (
    <Flex flexWrap="wrap" gap={2}>
      {isDesktop ? <Button text="Edit" /> : <IconButton icon={EditIcon} aria-label="Edit" />}
      {isDesktop ? (
        <Button text="Delete" tone="critical" />
      ) : (
        <IconButton icon={TrashIcon} aria-label="Delete" tone="critical" />
      )}
      <Popover id="more-actions">
        <Popover.Trigger>
          <IconButton icon={FilterIcon} aria-label="More actions" level="tertiary" />
        </Popover.Trigger>
        <Popover.Content placement="bottom-end">
          <Flex flexDirection="column" gap={1} padding={2}>
            <Button text="Filter" level="tertiary" />
            <Button text="Sort" level="tertiary" />
          </Flex>
        </Popover.Content>
      </Popover>
    </Flex>
  )
}
