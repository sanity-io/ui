import {Button, Dialog, Flex} from '@sanity/ui'
import {useState} from 'react'

// Dialog stays mounted. `open` decides whether it is shown, so the open and close
// transitions run. Do not mount it conditionally.
export function Example() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button text="Delete page" tone="critical" onClick={() => setOpen(true)} />
      <Dialog header="Delete page?" open={open} onClose={() => setOpen(false)} size={1}>
        <Dialog.Content>This can't be undone.</Dialog.Content>
        <Dialog.Footer>
          <Flex gap={3} justifyContent="flex-end">
            <Button text="Cancel" level="secondary" onClick={() => setOpen(false)} />
            <Button text="Delete" tone="critical" level="primary" onClick={() => setOpen(false)} />
          </Flex>
        </Dialog.Footer>
      </Dialog>
    </>
  )
}
