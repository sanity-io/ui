import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button, Menu} from '@sanity/ui'
import {useRef} from 'react'

// Menu does not close when an item is chosen. Keep a ref to Menu.Content and call
// hidePopover() in the item's handler.
export function PublishMenu({onPublish}: {onPublish: () => void}) {
  const contentRef = useRef<HTMLDivElement>(null)

  return (
    <Menu>
      <Menu.Trigger>
        <Button text="Publish options" iconEnd={ChevronDownIcon} />
      </Menu.Trigger>
      <Menu.Content aria-label="Publish options" ref={contentRef}>
        <Menu.Button
          text="Publish now"
          onClick={() => {
            onPublish()
            contentRef.current?.hidePopover()
          }}
        />
        <Menu.Button text="Schedule for later" onClick={() => contentRef.current?.hidePopover()} />
      </Menu.Content>
    </Menu>
  )
}
