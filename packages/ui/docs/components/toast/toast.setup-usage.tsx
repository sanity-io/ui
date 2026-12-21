import {Button, Toaster, useToast} from '@sanity/ui'
import {useRef} from 'react'

// Render Toaster once, near the root. Any component inside it can call useToast().
export function Example() {
  return (
    <Toaster>
      <SaveButton />
    </Toaster>
  )
}

function SaveButton() {
  const {push} = useToast()
  // push() returns the id of the toast. Keep it to update the same toast later.
  const toastId = useRef<string | undefined>(undefined)

  return (
    <Button
      text="Save"
      onClick={() => {
        if (toastId.current) {
          // Pushing an existing id updates that toast and restarts its timer.
          push({id: toastId.current, title: 'Still saving', tone: 'default'})
          return
        }

        toastId.current = push({
          title: 'Saving changes',
          description: 'Your changes are being saved.',
          tone: 'default',
          closable: true,
          duration: 5000,
        })
      }}
    />
  )
}
