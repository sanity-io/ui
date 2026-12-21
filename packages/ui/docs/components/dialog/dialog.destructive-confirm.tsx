import {TrashIcon} from '@sanity/icons/Trash'
import {Button, Dialog, Flex, Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ "Delete?" and "Yes" don't say what will be lost.
// @audit-ignore-end
// ✓ the title names the action and its target. The body says what goes and whether it can be recovered.
// The buttons repeat the action: "Delete page" and "Do not delete", not "Yes" and "No".
export function Example({
  title,
  onDelete,
  onClose,
}: {
  title: string
  onDelete: () => void
  onClose: () => void
}) {
  return (
    <Dialog open onClose={onClose} header={`Delete “${title}”?`}>
      <Dialog.Content>
        <Text>This deletes the page and its 4 versions. It can't be recovered.</Text>
      </Dialog.Content>
      <Dialog.Footer>
        <Flex gap={3} justifyContent="flex-end">
          <Button text="Do not delete" level="secondary" onClick={onClose} />
          <Button
            text="Delete page"
            tone="critical"
            level="primary"
            iconStart={TrashIcon}
            onClick={onDelete}
          />
        </Flex>
      </Dialog.Footer>
    </Dialog>
  )
}
