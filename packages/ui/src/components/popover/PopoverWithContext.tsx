import clsx from 'clsx'
import {
  Children,
  cloneElement,
  createContext,
  useContext,
  useId,
  useState,
  type ReactElement,
} from 'react'
import {flushSync} from 'react-dom'

import {useIsClient} from '../../hooks/useIsClient'
import {getProps} from '../../utils/getProps'
import {mergeTriggerProps} from '../../utils/mergeTriggerProps'
import {renderPortal} from '../../utils/renderPortal'
import {suffixClassName} from '../../utils/suffixClassName'
import {
  type PopoverContentProps,
  type PopoverProps,
  type PopoverTriggerProps,
  popoverContentProps,
} from './popover-with-context.props'

const popoverClassName = suffixClassName('sui-Popover')

type PopoverContextValue = {
  anchorName: PopoverProps['anchorName']
  id: string
  open: boolean
  setOpen: (open: boolean) => void
}

const PopoverContext = createContext<PopoverContextValue | null>(null)

function usePopover(name: string) {
  const context = useContext(PopoverContext)

  if (!context) {
    throw new Error(`${name} must be rendered inside Popover`)
  }

  return context
}

function PopoverRoot({id: idProp, anchorName, children}: PopoverProps) {
  const reactId = useId()
  const id = idProp || reactId
  const [open, setOpen] = useState(false)

  return (
    <PopoverContext.Provider value={{anchorName, id, open, setOpen}}>
      {children}
    </PopoverContext.Provider>
  )
}

function PopoverTrigger({
  children,
  triggerProps: forwardedTriggerProps,
}: PopoverTriggerProps & {
  triggerProps?: Record<string, unknown>
}) {
  const {anchorName, id, open} = usePopover('Popover.Trigger')
  const child = Children.only(children) as ReactElement<Record<string, unknown>>

  const triggerProps = {
    'popoverTarget': id,
    'style': {anchorName: `--anchor-${anchorName || id}`},
    'aria-expanded': open,
  }

  const elementType = child.type as {forwardsTriggerProps?: boolean}

  if (elementType.forwardsTriggerProps) {
    return cloneElement(child, {triggerProps})
  }

  return cloneElement(child, mergeTriggerProps(child.props, forwardedTriggerProps, triggerProps))
}

function PopoverContent({
  children,
  placement = 'bottom',
  fullBleed = false,
  onBeforeToggle: onBeforeToggleProp,
  onToggle: onToggleProp,
  ...props
}: PopoverContentProps) {
  const {anchorName, id, setOpen} = usePopover('Popover.Content')
  const [load, setLoad] = useState(false)
  const isClient = useIsClient()

  const {className, style, portal, ...contentRest} = getProps(
    {placement, fullBleed, ...props},
    popoverContentProps,
  )

  return renderPortal(
    <div
      {...contentRest}
      className={clsx(
        popoverClassName,
        'sui-radius3 sui-position-fixed sui-shadow2 sui-text-body1 sui-text-trim-edge',
        className,
      )}
      style={{
        ...style,
        positionAnchor: `--anchor-${anchorName || id}`,
      }}
      data-ui="Popover"
      popover="auto"
      id={id}
      onToggle={(e) => {
        setOpen(e.currentTarget.matches(':popover-open'))
        onToggleProp?.(e)
      }}
      onBeforeToggle={(e) => {
        if (e.newState === 'open') {
          flushSync(() => setLoad(true))
        }
        onBeforeToggleProp?.(e)
      }}
    >
      {load && children}
    </div>,
    isClient,
    portal,
  )
}

/** @beta */
export const PopoverWithContext = Object.assign(PopoverRoot, {
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  forwardsTriggerProps: true,
})

export type {
  PopoverProps as PopoverWithContextProps,
  PopoverTriggerProps as PopoverWithContextTriggerProps,
  PopoverContentProps as PopoverWithContextContentProps,
}
