import {EditIcon} from '@sanity/icons/Edit'
import {FilterIcon} from '@sanity/icons/Filter'
import {TrashIcon} from '@sanity/icons/Trash'
import {Button, Flex, IconButton, Popover} from '@sanity/ui'

// @audit-ignore-start
// ✗ Five labeled buttons overflow at 375px, even with flexWrap
export function Wrong() {
  return (
    <Flex flexWrap="wrap" gap={2}>
      <Button level="tertiary" text="Edit" />
      <Button level="tertiary" text="Duplicate" />
      <Button level="tertiary" text="Filter" />
      <Button level="tertiary" text="Sort" />
      <Button level="tertiary" text="Delete" tone="critical" iconStart={TrashIcon} />
    </Flex>
  )
}
// @audit-ignore-end

// ✓ On mobile, primary actions are icon-only with an aria-label, and secondary actions sit in a Popover
export function Correct({isDesktop}: {isDesktop: boolean}) {
  return (
    <Flex flexWrap="wrap" gap={2}>
      {isDesktop ? (
        <Button level="tertiary" text="Edit" />
      ) : (
        <IconButton icon={EditIcon} level="tertiary" aria-label="Edit" />
      )}
      {isDesktop ? (
        <Button level="tertiary" text="Delete" tone="critical" iconStart={TrashIcon} />
      ) : (
        <IconButton icon={TrashIcon} level="primary" aria-label="Delete" tone="critical" />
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
