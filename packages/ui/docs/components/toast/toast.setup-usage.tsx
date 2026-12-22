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
  // push() returns the id of the toast. Keep it so a second save updates the same toast.
  const toastId = useRef<string | undefined>(undefined)

  return (
    <Button
      text="Save"
      onClick={() => {
        // The first save creates the toast. Each later save pushes the same id, which
        // updates that toast and restarts its timer instead of stacking a new one.
        toastId.current = push({
          id: toastId.current,
          title: 'Document saved',
          tone: 'positive',
        })
      }}
    />
  )
}
