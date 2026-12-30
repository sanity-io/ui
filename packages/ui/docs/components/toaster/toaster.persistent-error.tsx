import {Button, Toaster, useToast} from '@sanity/ui'

// Stand-in for your own upload request. It fails after a few seconds.
function uploadFile(): Promise<void> {
  return new Promise((_, reject) => setTimeout(() => reject(new Error('Too large')), 4000))
}

// The Toaster renders once, near the root of the app, and useToast() works
// for anything inside it.
export function Example() {
  return (
    <Toaster>
      <UploadButton />
    </Toaster>
  )
}

// A failure the user has to act on stays open until they close it. Infinity keeps
// the toast open, and closable stays on, the default, so there is always a way to dismiss it.
function UploadButton() {
  const {push} = useToast()

  return (
    <Button
      text="Upload"
      onClick={async () => {
        try {
          await uploadFile()
        } catch {
          push({
            title: 'Upload failed. The file exceeds the size limit.',
            tone: 'critical',
            duration: Infinity,
          })
        }
      }}
    />
  )
}
