import clsx from 'clsx'
import {cloneElement, useId, useState} from 'react'

import {useIsClient} from '../../hooks/useIsClient'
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
  const id = idProp || reactId
  const popoverContext = usePopoverContext()
  const anchorId = popoverContext?.id ?? id
  const [dismissed, setDismissed] = useState(false)
  const isClient = useIsClient()

  const trigger = cloneElement(
    children,
    mergeTriggerProps(
      children.props,
      {
        'aria-describedby': id,
        'interestfor': id,
        'style': {anchorName: `--anchor-${anchorId}`},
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
            positionAnchor: `--anchor-${anchorId}`,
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
      )}
    </>
  )
}

/** @beta */
export const Tooltip = Object.assign(TooltipRoot, {
  forwardsTriggerProps: true,
}) as typeof TooltipRoot

export type {TooltipProps}
