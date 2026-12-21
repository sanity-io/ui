import {Dialog, Text} from '@sanity/ui'

// ✓ topAnchor docks the Dialog 10vh from the top, so it doesn't shift as its content grows
export function Example({onClose}: {onClose: () => void}) {
  return (
    <Dialog open topAnchor="10vh" onClose={onClose} header="Review changes">
      <Dialog.Content>
        <Text>Three fields changed since the last publish.</Text>
      </Dialog.Content>
    </Dialog>
  )
}
