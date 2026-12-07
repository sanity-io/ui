import type {
  ComponentProps,
  ComponentType,
  ForwardRefExoticComponent,
  ReactElement,
  RefAttributes,
  SVGProps,
} from 'react'

import {type MarginProps, marginProps} from '../../props/margin'
import {type ToneProps, toneProps} from '../../props/tone'
import {type TypographyProps, typographyProps} from '../../props/typography'
import {ICON_SIZE, type IconSize} from '../../types/Icon'
import type {PropDef} from '../../types/PropDef'
import type {Responsive} from '../../types/Responsive'

export type IconComponent =
  | ComponentType<SVGProps<SVGSVGElement>>
  | ForwardRefExoticComponent<Omit<SVGProps<SVGSVGElement>, 'ref'> & RefAttributes<SVGSVGElement>>

/** @public */
export interface IconProps
  extends ComponentProps<'svg'>, Pick<TypographyProps, 'muted'>, MarginProps, ToneProps {
  /**
   * The icon component to render.
   */
  icon: IconComponent | ReactElement<SVGProps<SVGSVGElement>>
  /**
   * Sets icon size.
   */
  size?: Responsive<IconSize>
  /**
   * Removes the icon's built-in padding. Sets height equal to trimmed text.
   */
  trim?: boolean
}

export const iconProps: Record<string, PropDef> = {
  icon: {
    type: 'string',
  },
  size: {
    type: 'union',
    className: 'icon-body',
    values: ICON_SIZE,
  },
  muted: typographyProps['muted'] as PropDef,
  trim: {
    type: 'boolean',
    className: 'icon-trim',
    inverseClassName: 'icon-trim-none',
  },
  ...toneProps,
  ...marginProps,
}
