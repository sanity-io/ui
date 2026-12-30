import {Button, Toaster, useToast} from '@sanity/ui'

// Publishing takes a few seconds, so the press gives no result by itself.
// The toast reports the outcome once the work finishes in the background.
// Stand-in for your own publish request.
function publishDocument(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 4000))
}

// The Toaster renders once, near the root of the app, and useToast() works
// for anything inside it.
function PublishButton() {
  const {push} = useToast()

  return (
    <Button
      text="Publish"
      onClick={async () => {
        await publishDocument()
        push({title: 'Document published', tone: 'positive'})
      }}
    />
  )
}

export function Example() {
  return (
    <Toaster>
      <PublishButton />
    </Toaster>
  )
}
