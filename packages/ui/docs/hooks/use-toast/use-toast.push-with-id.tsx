import {Button, Toaster, useToast} from '@sanity/ui'
import {useRef} from 'react'

// Stand-in for your own publish request, which takes a few seconds.
function publishDocument(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 4000))
}

// The Toaster renders once, near the root of the app, and useToast() works
// for anything inside it.
export function Example() {
  return (
    <Toaster>
      <PublishButton />
    </Toaster>
  )
}

// Keep the id from the first push, so later pushes update that toast.
function PublishButton() {
  const {push} = useToast()
  const toastId = useRef<string | undefined>(undefined)

  return (
    <Button
      text="Publish"
      onClick={async () => {
        await publishDocument()
        toastId.current = push({
          id: toastId.current,
          title: 'Document published',
          tone: 'positive',
        })
      }}
    />
  )
}
