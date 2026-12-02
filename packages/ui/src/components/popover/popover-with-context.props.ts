import type {ComponentProps, ReactElement, ReactNode} from 'react'

import {type PlacementProps, placementProps} from '../../props/placement'
import type {PropDef} from '../../types/PropDef'

/** @beta */
export interface PopoverProps {
  /**
   * Shared anchor identifier.
   * @remarks With compound `PopoverWithContext`, a nested `Tooltip` inherits this when `anchorName` is omitted.
   * For the `Popover` convenience API, set the same value on both components.
   */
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
export interface PopoverContentProps
  extends Omit<ComponentProps<'div'>, 'id' | 'popover'>, PlacementProps {
  /**
   * Removes popover padding.
   */
  fullBleed?: boolean
  /**
   * Renders the content into `document.body` through a React portal instead of inline.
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
