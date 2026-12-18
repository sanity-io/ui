import type {ElementType} from 'react'

import {type ToneProps, toneProps} from '../../props/tone'
import {BADGE_DENSITY, type BadgeDensity} from '../../types/Badge'
import type {Polymorphic} from '../../types/Polymorphic'
import type {PropDef} from '../../types/PropDef'
import type {IconProps} from '../icon/icon.props'

/** @public */
export type BadgeProps<T extends ElementType = 'span'> = Polymorphic<
  T,
  ToneProps & {
    /** HTML element to render. */
    as?: T
    /** Sets font size and padding together to specify size */
    density?: BadgeDensity
    /** Shows an icon in the start position (left side in left-to-right languages). */
    iconStart?: IconProps['icon']
    /** Sets Badge's text label. Use instead of children unless you have a special use case. */
    text?: string
  }
>

export const badgeProps: Record<string, PropDef> = {
  as: {
    type: 'string',
  },
  density: {
    type: 'union',
    values: BADGE_DENSITY,
  },
  iconStart: {
    type: 'string',
  },
  text: {
    type: 'string',
  },
  ...toneProps,
}
