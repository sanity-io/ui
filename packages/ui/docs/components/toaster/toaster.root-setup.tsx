import {Toaster} from '@sanity/ui'

// Render Toaster once, near the root. Anything inside it can call useToast().
export function Example() {
  return (
    <Toaster>
      <div>{/* the app */}</div>
    </Toaster>
  )
}
