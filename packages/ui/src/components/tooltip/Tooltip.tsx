import clsx from 'clsx'
import {cloneElement, useId, useState, type ReactNode, type ToggleEvent} from 'react'

import {useIsClient} from '../../hooks/useIsClient'
import {getProps} from '../../utils/getProps'
import {mergeTriggerProps} from '../../utils/mergeTriggerProps'
import {renderPortal} from '../../utils/renderPortal'
import {suffixClassName} from '../../utils/suffixClassName'
import {usePopoverContext} from '../popover/popover-context'
import {type TooltipProps, tooltipProps} from './tooltip.props'

const tooltipClassName = suffixClassName('sui-Tooltip')

function resolveTooltipAnchorName(
  anchorName: ReactNode | undefined,
  tooltipId: string,
  popoverContext: ReturnType<typeof usePopoverContext>,
) {
  if (anchorName) {
    return anchorName
  }

  if (popoverContext) {
    return popoverContext.anchorName || popoverContext.id
  }

  return tooltipId
}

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
    anchorName,
    content,
    portal,
    triggerProps: forwardedTriggerProps,
    ...rest
  } = getProps({placement, ...props}, tooltipProps)
  const reactId = useId()
  const id = idProp || reactId
  const popoverContext = usePopoverContext()
  const resolvedAnchorName = resolveTooltipAnchorName(anchorName, id, popoverContext)
  const [dismissed, setDismissed] = useState(false)
  const isClient = useIsClient()

  const triggerProps = {
    'aria-describedby': id,
    'interestfor': id,
    'style': {anchorName: `--anchor-${resolvedAnchorName}`},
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
  }

  const trigger = children.type.forwardsTriggerProps
    ? cloneElement(children, {triggerProps})
    : cloneElement(children, mergeTriggerProps(children.props, forwardedTriggerProps, triggerProps))

  const handleBeforeToggle = (e: ToggleEvent) => {
    if (e.newState === 'open' && dismissed) {
      e.preventDefault()
    }
  }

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
            positionAnchor: `--anchor-${resolvedAnchorName}`,
          }}
          data-ui="Tooltip"
          role="tooltip"
          popover="hint"
          id={id}
          onBeforeToggle={handleBeforeToggle}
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
