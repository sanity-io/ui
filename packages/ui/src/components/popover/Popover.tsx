import clsx from 'clsx'
import {Children, cloneElement, useId, useState} from 'react'
import {flushSync} from 'react-dom'

import {useIsClient} from '../../hooks/useIsClient'
import {usePortalContainer} from '../../portal/PortalProvider'
import {getProps} from '../../utils/getProps'
import {mergeTriggerProps} from '../../utils/mergeTriggerProps'
import {renderPortal} from '../../utils/renderPortal'
import {suffixClassName} from '../../utils/suffixClassName'
import {PopoverContext, usePopover} from './popover-context'
import {
  type PopoverContentProps,
  type PopoverProps,
  type PopoverTriggerProps,
  popoverContentProps,
} from './popover.props'

const popoverClassName = suffixClassName('sui-Popover')

function PopoverRoot({id: idProp, children}: PopoverProps) {
  const reactId = useId()
  const id = idProp || reactId
  const [open, setOpen] = useState(false)

  return <PopoverContext.Provider value={{id, open, setOpen}}>{children}</PopoverContext.Provider>
}

function PopoverTrigger({
  children,
  triggerProps: forwardedTriggerProps,
}: PopoverTriggerProps & {triggerProps?: Record<string, unknown>}) {
  const {id, open} = usePopover('Popover.Trigger')
  const child = Children.only(children)

  const triggerProps = {
    'popoverTarget': id,
    'style': {anchorName: `--sui-anchor-${id}`},
    'aria-expanded': open,
  }

  if ((child.type as {forwardsTriggerProps?: boolean}).forwardsTriggerProps) {
    return cloneElement(child, {
      triggerProps: mergeTriggerProps({}, triggerProps, forwardedTriggerProps),
    })
  }

  return cloneElement(child, mergeTriggerProps(child.props, triggerProps, forwardedTriggerProps))
}

function PopoverContent({
  children,
  placement = 'bottom',
  fullBleed = false,
  onBeforeToggle,
  onToggle,
  ...props
}: PopoverContentProps) {
  const {className, style, portal, ...rest} = getProps(
    {placement, fullBleed, ...props},
    popoverContentProps,
  )
  const {id, setOpen} = usePopover('Popover.Content')
  const [load, setLoad] = useState(false)
  const isClient = useIsClient()
  const portalContainer = usePortalContainer()

  return renderPortal(
    <div
      data-ui="Popover"
      {...rest}
      className={clsx(
        popoverClassName,
        'sui-radius3 sui-position-fixed sui-shadow2 sui-text-body1 sui-text-trim-edge',
        className,
      )}
      style={{
        ...style,
        positionAnchor: `--sui-anchor-${id}`,
      }}
      popover="auto"
      id={id}
      onToggle={(e) => {
        setOpen(e.currentTarget.matches(':popover-open'))
        onToggle?.(e)
      }}
      onBeforeToggle={(e) => {
        if (e.newState === 'open') {
          flushSync(() => setLoad(true))
        }
        onBeforeToggle?.(e)
      }}
    >
      {load && children}
    </div>,
    isClient,
    portal,
    portalContainer,
  )
}

/** @beta */
export const Popover = Object.assign(PopoverRoot, {
  Trigger: PopoverTrigger,
  Content: PopoverContent,
})

export type {PopoverProps, PopoverTriggerProps, PopoverContentProps}
