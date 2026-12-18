import type {ComponentProps, ReactNode, ElementType} from 'react'

import {type GapProps, gapProps} from '../../props/gap'
import {heightProps} from '../../props/height'
import {paddingProps} from '../../props/padding'
import {BUTTON_DENSITY, BUTTON_TONE, type ButtonDensity, type ButtonTone} from '../../types/Button'
import type {InteractiveAs} from '../../types/Interactive'
import type {ListTag} from '../../types/List'
import type {Polymorphic} from '../../types/Polymorphic'
import type {PropDef} from '../../types/PropDef'
import type {Responsive} from '../../types/Responsive'

/** @beta */
export type ListProps<T extends ListTag = 'ul'> = Polymorphic<
  T,
  Pick<GapProps, 'gap'> & {
    /**
     * HTML element to render.
     */
    as?: T
  }
>

export const listProps: Record<string, PropDef> = {
  as: {
    type: 'string',
  },
  gap: gapProps['gap'] as PropDef,
}

/** @beta */
export interface ListItemProps extends ComponentProps<'li'> {}

/** @beta */
export type ListItemButtonProps<T extends ElementType = 'button'> = Polymorphic<
  T,
  {
    /**
     * Element or component to render for the press target.
     */
    as?: InteractiveAs<T>
    /**
     * Marks the row as the current selection.
     */
    current?: boolean
    /**
     * Sets horizontal padding, gap, and minimum row height together.
     */
    density?: Responsive<ButtonDensity>
    /**
     * Slot at the left edge of the row.
     */
    start?: ReactNode
    /**
     * Slot at the right edge of the row.
     */
    end?: ReactNode
    /**
     * Main label.
     */
    text?: ReactNode
    /**
     * Text below the title.
     */
    subtext?: ReactNode
    /**
     * Sets Button's semantic meaning and related color.
     */
    tone?: ButtonTone
  }
>

export const listButtonProps: Record<string, PropDef> = {
  as: {
    type: 'string',
  },
  current: {
    type: 'boolean',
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
      minHeight: {
        propDef: heightProps['minHeight'] as PropDef,
        mapping: {
          regular: '25px',
          loose: '33px',
        },
      },
      padding: {
        propDef: paddingProps['padding'] as PropDef,
        mapping: {
          regular: 2,
          loose: 3,
        },
      },
    },
  },
  end: {
    type: 'string',
  },
  start: {
    type: 'string',
  },
  text: {
    type: 'string',
  },
  subtext: {
    type: 'string',
  },
  tone: {
    type: 'union',
    className: 'tone',
    values: BUTTON_TONE,
  },
}

/** @beta */
export interface ListImageProps extends ComponentProps<'img'> {}
