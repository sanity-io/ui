import {Button, Dialog, Flex, Text} from '@sanity/ui'
import {useState} from 'react'

type Page = {title: string}

export function Example({page, onPublish}: {page: Page; onPublish: (page: Page) => void}) {
  const [open, setOpen] = useState(false)

  function handlePublish() {
    onPublish(page)
    setOpen(false)
  }

  return (
    <>
      <Button level="tertiary" text="Publish page…" onClick={() => setOpen(true)} />
      <Dialog open={open} onClose={() => setOpen(false)} header={`Publish '${page.title}'?`}>
        <Dialog.Content>
          <Text>The page goes live on your site straight away. You can unpublish it later.</Text>
        </Dialog.Content>
        <Dialog.Footer>
          <Flex gap={3} justifyContent="flex-end">
            <Button text="Do not publish" level="secondary" onClick={() => setOpen(false)} />
            <Button level="primary" text="Publish page" onClick={handlePublish} />
          </Flex>
        </Dialog.Footer>
      </Dialog>
    </>
  )
}
