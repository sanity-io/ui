import {TrashIcon} from '@sanity/icons/Trash'
import {Button, Toaster, useToast} from '@sanity/ui'

// Set the timer from the message length: 500 ms per word, between 5 and 10 seconds.
function durationFor(title: string, description = '') {
  const words = `${title} ${description}`.trim().split(/\s+/).length
  return Math.min(10000, Math.max(5000, words * 500))
}

export function Example() {
  return (
    <Toaster>
      <DeleteButton />
    </Toaster>
  )
}

// Stand-in for your own request, which takes a few seconds.
function deleteItems(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 4000))
}

function DeleteButton() {
  const {push} = useToast()

  return (
    <Button
      text="Delete 3 items"
      tone="critical"
      iconStart={TrashIcon}
      onClick={async () => {
        await deleteItems()
        // One summary toast for the batch, not one toast per item.
        const title = '3 items deleted'
        const description = 'The documents and their drafts were removed.'

        push({
          title,
          description,
          tone: 'positive',
          duration: durationFor(title, description),
        })
      }}
    />
  )
}
