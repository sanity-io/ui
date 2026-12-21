import type {ComponentProps, ReactElement, ReactNode} from 'react'

import {type PlacementProps, placementProps} from '../../props/placement'
import type {PropDef} from '../../types/PropDef'

/** @public */
export interface TooltipProps
  extends Omit<ComponentProps<'div'>, 'children' | 'content'>, PlacementProps {
  /**
   * The trigger element.
   */
  children: ReactElement<Record<string, unknown>>
  /**
   * The tooltip label.
   */
  content?: ReactNode
  /**
   * Renders the label in a portal instead of inline. Uses `PortalProvider`'s `data-sui-portal` target when wrapped; otherwise `document.body`.
   */
  portal?: boolean
}

export const tooltipProps: Record<string, PropDef> = {
  content: {
    type: 'string',
  },
  portal: {
    type: 'boolean',
  },
  ...placementProps,
}
