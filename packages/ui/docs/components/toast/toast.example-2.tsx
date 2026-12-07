import {Button, useToast} from '@sanity/ui'

// A failure the user has to act on stays open until they close it. Infinity keeps
// the toast open, and closable stays on, the default, so there is always a way to dismiss it.
export function UploadButton() {
  const toast = useToast()

  return (
    <Button
      text="Upload"
      onClick={() => {
        toast.push({
          title: 'Upload failed. The file exceeds the size limit.',
          tone: 'critical',
          duration: Infinity,
        })
      }}
    />
  )
}
