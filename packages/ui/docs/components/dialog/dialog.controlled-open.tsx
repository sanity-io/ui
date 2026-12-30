import {TrashIcon} from '@sanity/icons/Trash'
import {Button, Dialog, Flex, Text} from '@sanity/ui'
import {useState} from 'react'

// Dialog stays mounted. `open` decides whether it is shown, so the open and close
// transitions run. Do not mount it conditionally.
export function Example({title, onDelete}: {title: string; onDelete: () => void}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        level="primary"
        text="Delete page"
        tone="critical"
        iconStart={TrashIcon}
        onClick={() => setOpen(true)}
      />
      <Dialog header={`Delete “${title}”?`} open={open} onClose={() => setOpen(false)} size={1}>
        <Dialog.Content>
          <Text>This deletes the page and its 4 versions. It can't be recovered.</Text>
        </Dialog.Content>
        <Dialog.Footer>
          <Flex gap={3} justifyContent="flex-end">
            <Button text="Do not delete" level="secondary" onClick={() => setOpen(false)} />
            <Button
              text="Delete page"
              tone="critical"
              level="primary"
              iconStart={TrashIcon}
              onClick={() => {
                onDelete()
                setOpen(false)
              }}
            />
          </Flex>
        </Dialog.Footer>
      </Dialog>
    </>
  )
}
