import type {ComponentProps, ReactElement, ReactNode} from 'react'

import {type PlacementProps, placementProps} from '../../props/placement'
import type {PropDef} from '../../types/PropDef'

/** @beta */
export interface PopoverProps {
  anchorName?: ReactNode
  /** Sets the `id` on the popover element (and `popoverTarget` on the trigger). */
  id?: string
  children?: ReactNode
}

/** @beta */
export interface PopoverTriggerProps {
  children: ReactElement<Record<string, unknown>>
}

/** @beta */
export interface PopoverContentProps extends ComponentProps<'div'>, PlacementProps {
  fullBleed?: boolean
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
