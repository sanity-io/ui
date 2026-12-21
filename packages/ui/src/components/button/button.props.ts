import type {ElementType} from 'react'

import {gapProps} from '../../props/gap'
import {heightProps} from '../../props/height'
import {paddingProps} from '../../props/padding'
import {widthProps} from '../../props/width'
import {
  BUTTON_DENSITY,
  BUTTON_LEVEL,
  BUTTON_TONE,
  type ButtonDensity,
  type ButtonLevel,
  type ButtonTone,
} from '../../types/Button'
import type {InteractiveAs} from '../../types/Interactive'
import type {Polymorphic} from '../../types/Polymorphic'
import type {PropDef} from '../../types/PropDef'
import type {Responsive} from '../../types/Responsive'
import type {IconProps} from '../icon/icon.props'

/** @public */
export type ButtonProps<T extends ElementType = 'button'> = Polymorphic<
  T,
  {
    /**
     * HTML element to render.
     */
    as?: InteractiveAs<T>
    /**
     * Sets padding and gap together to specify size.
     */
    density?: Responsive<ButtonDensity>
    /**
     * Sets Button to fill the width of its container.
     */
    fullWidth?: Responsive<boolean>
    /**
     * Shows an icon in the start position (left side in left-to-right languages).
     */
    iconStart?: IconProps['icon']
    /**
     * Shows an icon in the end position (right side in left-to-right languages).
     */
    iconEnd?: IconProps['icon']
    /**
     * Sets the importance of Button's action.
     */
    level?: ButtonLevel
    /**
     * Places Button into a loading state.
     */
    loading?: boolean
    /**
     * Visually styles the button in a pressed state, and sets aria-pressed to the provided value
     */
    pressed?: boolean
    /**
     * Sets Button's text label.
     */
    text?: string
    /**
     * Sets Button's semantic meaning and related color.
     */
    tone?: ButtonTone
  }
>

export const buttonProps: Record<string, PropDef> = {
  as: {
    type: 'string',
  },
  density: {
    type: 'composite',
    values: BUTTON_DENSITY,
    composition: {
      gap: {
        propDef: gapProps['gap'] as PropDef,
        mapping: {
          regular: 2,
          loose: 3,
        },
      },
      padding: {
        propDef: paddingProps['padding'] as PropDef,
        mapping: {
          regular: 2,
          loose: 3,
        },
      },
      minHeight: {
        propDef: heightProps['minHeight'] as PropDef,
        mapping: {
          regular: '25px',
          loose: '33px',
        },
      },
      minWidth: {
        propDef: widthProps['minWidth'] as PropDef,
        mapping: {
          regular: '25px',
          loose: '33px',
        },
      },
    },
  },
  fullWidth: {
    type: 'boolean',
    className: 'width-full',
    inverseClassName: 'width-auto',
  },
  iconStart: {
    type: 'string',
  },
  iconEnd: {
    type: 'string',
  },
  level: {
    type: 'union',
    className: 'button-level',
    values: BUTTON_LEVEL,
  },
  loading: {
    type: 'boolean',
  },
  text: {
    type: 'string',
  },
  tone: {
    type: 'union',
    className: 'tone',
    values: BUTTON_TONE,
  },
}
