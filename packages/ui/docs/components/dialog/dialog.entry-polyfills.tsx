// In the app's entry file, import the polyfills once, before anything renders.
// Dialog depends on them for backdrop-click dismissal in Safari.
import '@sanity/ui/polyfills'
import {Dialog, Text} from '@sanity/ui'

export function Example({open, onClose}: {open: boolean; onClose: () => void}) {
  return (
    <Dialog header="Edit title" open={open} onClose={onClose}>
      <Dialog.Content>
        <Text>Click outside the dialog to dismiss it.</Text>
      </Dialog.Content>
    </Dialog>
  )
}
