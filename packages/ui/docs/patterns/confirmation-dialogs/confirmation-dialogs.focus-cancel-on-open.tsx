import {TrashIcon} from '@sanity/icons/Trash'
import {Popover, Box, VStack, Text, Button, Flex} from '@sanity/ui'
import {type ReactNode, useEffect, useRef} from 'react'

// Focuses the first button, Cancel, each time the panel opens. A destructive
// confirm should start on the safe action. See popover.focus-first-control.tsx for why this uses an
// effect instead of autoFocus.
function FocusOnOpen({children}: {children: ReactNode}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('button')?.focus()
  }, [])

  return <div ref={ref}>{children}</div>
}

export function DeleteRowConfirm({onConfirm, message}: {onConfirm: () => void; message: string}) {
  // Popover is uncontrolled — the trigger opens it and the browser closes it.
  // There is no open/onClose prop, and Escape and outside-click dismissal come
  // from the browser. To close it yourself after confirming, call the native
  // popover API on the content element.
  const contentRef = useRef<HTMLDivElement>(null)

  return (
    <Popover>
      <Popover.Trigger>
        <Button text="Delete" tone="critical" level="tertiary" iconStart={TrashIcon} />
      </Popover.Trigger>
      <Popover.Content ref={contentRef} placement="top">
        <Box padding={3}>
          <FocusOnOpen>
            <VStack gap={3}>
              <Text size={1}>{message}</Text>
              <Flex gap={2} justifyContent="flex-end">
                <Button
                  text="Cancel"
                  level="secondary"
                  onClick={() => contentRef.current?.hidePopover()}
                />
                <Button
                  text="Delete"
                  tone="critical"
                  level="primary"
                  iconStart={TrashIcon}
                  onClick={() => {
                    onConfirm()
                    contentRef.current?.hidePopover()
                  }}
                />
              </Flex>
            </VStack>
          </FocusOnOpen>
        </Box>
      </Popover.Content>
    </Popover>
  )
}
