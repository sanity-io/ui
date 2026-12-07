import {Button, Toaster, useToast} from '@sanity/ui'

// Confirms an action that finished in the background. The Toaster renders once,
// near the root of the app, and useToast() works for anything inside it.
function PublishButton() {
  const toast = useToast()

  return (
    <Button
      text="Publish"
      onClick={() => {
        toast.push({title: 'Document published', tone: 'positive'})
      }}
    />
  )
}

export function App() {
  return (
    <Toaster>
      <PublishButton />
    </Toaster>
  )
}
