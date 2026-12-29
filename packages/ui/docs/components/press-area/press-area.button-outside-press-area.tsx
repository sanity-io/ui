import {Button, Card, Flex, Heading, PressArea} from '@sanity/ui'

type RowProps = {title: string; onOpen: () => void; onEdit: () => void}

// @audit-ignore-start
// ✗ Button inside a clickable PressArea. Screen readers and keyboard users can't reach the inner Button reliably.
export function ButtonInside({title, onOpen, onEdit}: RowProps) {
  return (
    <PressArea onClick={onOpen}>
      <Card>
        <Heading as="h3">{title}</Heading>
        <Button level="tertiary" text="Quick edit" onClick={onEdit} />
      </Card>
    </PressArea>
  )
}
// @audit-ignore-end

// ✓ the secondary action sits outside the press surface, as a sibling
export function Example({title, onOpen, onEdit}: RowProps) {
  return (
    <Flex alignItems="center" gap={2}>
      <PressArea onClick={onOpen} aria-label={`Open ${title}`}>
        <Card>
          <Heading as="h3">{title}</Heading>
        </Card>
      </PressArea>
      <Button level="tertiary" text="Quick edit" onClick={onEdit} />
    </Flex>
  )
}
