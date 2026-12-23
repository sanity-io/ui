import type {ComponentProps, ReactElement, ReactNode} from 'react'

import {type PlacementProps, placementProps} from '../../props/placement'
import type {PropDef} from '../../types/PropDef'

/** @beta */
export interface PopoverProps {
  /**
   * Sets the `id` on content and `popoverTarget` on trigger.
   */
  id?: string
  /**
   * The trigger and content nodes.
   */
  children?: ReactNode
}

/** @beta */
export interface PopoverTriggerProps {
  /**
   * The trigger element.
   * @remarks Popover clones it and attaches the `popovertarget` attribute that opens the floating layer.
   */
  children: ReactElement<Record<string, unknown>>
}

/** @beta */
export interface PopoverContentProps
  extends Omit<ComponentProps<'div'>, 'id' | 'popover'>, PlacementProps {
  /**
   * Removes popover padding.
   */
  fullBleed?: boolean
  /**
   * Renders the content in a portal instead of inline. Uses `PortalProvider`'s `data-sui-portal` target when wrapped; otherwise `document.body`.
   */
  portal?: boolean
}

export const popoverContentProps: Record<string, PropDef> = {
  fullBleed: {
    type: 'boolean',
    className: 'p0',
    inverseClassName: 'p2',
  },
  portal: {
    type: 'boolean',
  },
  ...placementProps,
}
