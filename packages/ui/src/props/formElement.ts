import {
  FORM_ELEMENT_DENSITY,
  FORM_ELEMENT_TEXT,
  type FormElementDensity,
} from '../types/FormElement'
import type {PropDef} from '../types/PropDef'
import type {Responsive} from '../types/Responsive'
import {paddingProps} from './padding'
import {typographyProps} from './typography'

/** @public */
export type FormElementDensityProps = {
  /**
   * Sets padding, gap, and other spacing values on the form element.
   */
  density?: Responsive<FormElementDensity>
}

export const formElementDensityProps: Record<string, PropDef> = {
  density: {
    type: 'composite',
    values: FORM_ELEMENT_DENSITY,
    composition: {
      paddingX: {
        propDef: paddingProps['paddingX'] as PropDef,
        mapping: {
          regular: 2,
          loose: 3,
        },
      },
      paddingY: {
        propDef: paddingProps['paddingY'] as PropDef,
        mapping: {
          regular: 1,
          loose: 2,
        },
      },
      size: {
        propDef: {
          type: 'union',
          className: 'form-element-text',
          values: FORM_ELEMENT_TEXT,
        },
        mapping: {
          regular: 1,
          loose: 2,
        },
      },
    },
  },
}
