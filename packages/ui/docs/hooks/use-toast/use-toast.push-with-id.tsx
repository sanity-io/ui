import {Button, useToast} from '@sanity/ui'
import {useRef} from 'react'

// Stand-in for your own publish request, which takes a few seconds.
function publishDocument(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 4000))
}

// Keep the id from the first push, so later pushes update that toast.
export function Example() {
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
