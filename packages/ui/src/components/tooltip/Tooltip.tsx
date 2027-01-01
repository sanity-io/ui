import clsx from 'clsx'
import {Children, cloneElement, useId, useState} from 'react'

import {useIsClient} from '../../hooks/useIsClient'
import {usePortalContainer} from '../../portal/PortalProvider'
import {getProps} from '../../utils/getProps'
import {mergeTriggerProps} from '../../utils/mergeTriggerProps'
import {renderPortal} from '../../utils/renderPortal'
import {suffixClassName} from '../../utils/suffixClassName'
import {usePopoverContext} from '../popover/popover-context'
import {type TooltipProps, tooltipProps} from './tooltip.props'

const tooltipClassName = suffixClassName('sui-Tooltip')

function TooltipRoot({
  placement = 'bottom',
  ...props
}: TooltipProps & {
  triggerProps?: Record<string, unknown>
}) {
  const {
    children,
    className,
    style,
    id: idProp,
    content,
    portal,
    onBeforeToggle,
    triggerProps: forwardedTriggerProps,
    ...rest
  } = getProps({placement, ...props}, tooltipProps)
  const reactId = useId()
  const popoverContext = usePopoverContext()
  const isClient = useIsClient()
  const portalContainer = usePortalContainer()
  const [dismissed, setDismissed] = useState(false)
  const id = idProp || reactId
  const anchorId = popoverContext?.id ?? id
  const child = Children.only(children)

  const trigger = cloneElement(
    child,
    mergeTriggerProps(
      child.props,
      {
        'aria-describedby': id,
        'interestfor': id,
        'style': {anchorName: `--sui-anchor-${anchorId}`},
        'onMouseLeave': () => {
          setDismissed(false)
        },
        'onBlur': () => {
          setDismissed(false)
        },
        'onClick': () => {
          setDismissed(true)
          document.getElementById(id)?.hidePopover()
        },
      },
      forwardedTriggerProps,
    ),
  )

  return (
    <>
      {trigger}

      {renderPortal(
        <div
          className={clsx(
            tooltipClassName,
            'sui-p2 sui-radius2 sui-position-fixed sui-shadow2 sui-text-body1 sui-text-trim-edge',
            className,
          )}
          style={{
            ...style,
            positionAnchor: `--sui-anchor-${anchorId}`,
          }}
          data-ui="Tooltip"
          role="tooltip"
          popover="hint"
          id={id}
          onBeforeToggle={(e) => {
            if (e.newState === 'open' && dismissed) {
              e.preventDefault()
            }
            onBeforeToggle?.(e)
          }}
          {...rest}
        >
          {content}
        </div>,
        isClient,
        portal,
        portalContainer,
      )}
    </>
  )
}

/** @public */
export const Tooltip = Object.assign(TooltipRoot, {
  forwardsTriggerProps: true,
}) as typeof TooltipRoot

export type {TooltipProps}
